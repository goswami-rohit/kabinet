-- Canonical Kabinet PostgreSQL functions & trigger registry.
-- Keep synchronized with src/db/migrations/*.sql.

-- 1. Trigger-only auth user onboarding (NOT callable by anon/authenticated)
create or replace function kabinet.handle_new_auth_user()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_workspace_id uuid;
  v_display_name text;
begin
  v_display_name := nullif(btrim(coalesce(new.raw_user_meta_data ->> 'full_name', '')), '');

  insert into kabinet.profiles (user_id, display_name)
  values (new.id, v_display_name)
  on conflict (user_id) do nothing;

  select wm.workspace_id
    into v_workspace_id
    from kabinet.workspace_members wm
    join kabinet.workspaces w on w.id = wm.workspace_id
   where wm.user_id = new.id
     and w.is_personal = true
   order by w.created_at asc
   limit 1;

  if v_workspace_id is null then
    insert into kabinet.workspaces (name, created_by, is_personal)
    values ('Personal Workspace', new.id, true)
    returning id into v_workspace_id;

    insert into kabinet.workspace_members (workspace_id, user_id, role)
    values (v_workspace_id, new.id, 'owner')
    on conflict do nothing;

    insert into kabinet.workspace_plans (workspace_id, plan_code, status)
    values (v_workspace_id, 'free', 'active')
    on conflict do nothing;
  end if;

  return new;
end;
$$;

-- 2. List caller's workspaces and roles
create or replace function kabinet.list_my_workspaces()
returns table (
  workspace_id uuid,
  name text,
  slug text,
  is_personal boolean,
  role text,
  plan_code text,
  plan_name text,
  storage_limit_bytes bigint
)
language sql
security invoker
set search_path = kabinet, pg_temp
as $$
  select
    w.id as workspace_id,
    w.name,
    w.slug,
    w.is_personal,
    wm.role,
    pc.code as plan_code,
    pc.name as plan_name,
    pc.storage_limit_bytes
  from kabinet.workspace_members wm
  join kabinet.workspaces w on w.id = wm.workspace_id
  left join kabinet.workspace_plans wp
    on wp.workspace_id = w.id
   and wp.status in ('active', 'trialing', 'past_due')
  left join kabinet.plan_catalog pc on pc.code = wp.plan_code
  where wm.user_id = auth.uid()
  order by w.is_personal desc, w.created_at asc;
$$;

-- 3. Storage summary for a workspace (member-checked, active plan only)
create or replace function kabinet.get_storage_summary(p_workspace_id uuid)
returns table (
  plan_code text,
  plan_name text,
  storage_limit_bytes bigint,
  used_bytes bigint,
  remaining_bytes bigint,
  file_count bigint
)
language plpgsql
security invoker
set search_path = kabinet, pg_temp
as $$
declare
  v_uid uuid := auth.uid();
  v_limit bigint;
  v_used bigint;
  v_count bigint;
  v_code text;
  v_name text;
begin
  if v_uid is null then
    raise exception 'Authentication required';
  end if;

  if not exists (
    select 1 from kabinet.workspace_members
    where workspace_id = p_workspace_id and user_id = v_uid
  ) then
    raise exception 'Access denied';
  end if;

  select pc.code, pc.name, pc.storage_limit_bytes
    into v_code, v_name, v_limit
    from kabinet.workspace_plans wp
    join kabinet.plan_catalog pc on pc.code = wp.plan_code
   where wp.workspace_id = p_workspace_id
     and wp.status in ('active', 'trialing', 'past_due')
   limit 1;

  select coalesce(sum(size_bytes), 0), count(*)
    into v_used, v_count
    from kabinet.files
   where workspace_id = p_workspace_id;

  return query
  select
    coalesce(v_code, 'free'),
    coalesce(v_name, 'Free'),
    v_limit,
    v_used,
    case when v_limit is null then null else greatest(v_limit - v_used, 0) end,
    v_count;
end;
$$;

-- 4. Create folder with membership & same-workspace parent checks
create or replace function kabinet.create_folder(
  p_workspace_id uuid,
  p_name text,
  p_parent_id uuid default null
)
returns kabinet.folders
language plpgsql
security invoker
set search_path = kabinet, pg_temp
as $$
declare
  v_uid uuid := auth.uid();
  v_role text;
  v_row kabinet.folders;
begin
  if v_uid is null then
    raise exception 'Authentication required';
  end if;

  select role into v_role
    from kabinet.workspace_members
   where workspace_id = p_workspace_id and user_id = v_uid;

  if v_role is null or v_role = 'viewer' then
    raise exception 'Insufficient workspace permissions';
  end if;

  if p_parent_id is not null then
    if not exists (
      select 1 from kabinet.folders
      where id = p_parent_id and workspace_id = p_workspace_id
    ) then
      raise exception 'Parent folder not in workspace';
    end if;
  end if;

  insert into kabinet.folders (workspace_id, parent_id, name, created_by)
  values (p_workspace_id, p_parent_id, btrim(p_name), v_uid)
  returning * into v_row;

  return v_row;
end;
$$;

-- 5. Register uploaded file metadata with transactional quota enforcement
create or replace function kabinet.register_file(
  p_workspace_id uuid,
  p_folder_id uuid,
  p_original_name text,
  p_object_key text,
  p_mime_type text,
  p_size_bytes bigint,
  p_checksum_sha256 text default null
)
returns kabinet.files
language plpgsql
security invoker
set search_path = kabinet, pg_temp
as $$
declare
  v_uid uuid := auth.uid();
  v_role text;
  v_limit bigint;
  v_used bigint;
  v_prefix text;
  v_row kabinet.files;
begin
  if v_uid is null then
    raise exception 'Authentication required';
  end if;

  if p_size_bytes < 0 then
    raise exception 'Invalid file size';
  end if;

  select role into v_role
    from kabinet.workspace_members
   where workspace_id = p_workspace_id and user_id = v_uid;

  if v_role is null or v_role = 'viewer' then
    raise exception 'Insufficient workspace permissions';
  end if;

  v_prefix := p_workspace_id::text || '/';
  if position(v_prefix in p_object_key) <> 1 then
    raise exception 'Invalid object key workspace prefix';
  end if;

  if p_folder_id is not null then
    if not exists (
      select 1 from kabinet.folders
      where id = p_folder_id and workspace_id = p_workspace_id
    ) then
      raise exception 'Folder not in workspace';
    end if;
  end if;

  -- Serialize concurrent quota checks per workspace
  perform pg_advisory_xact_lock(hashtextextended(p_workspace_id::text, 0));

  select pc.storage_limit_bytes
    into v_limit
    from kabinet.workspace_plans wp
    join kabinet.plan_catalog pc on pc.code = wp.plan_code
   where wp.workspace_id = p_workspace_id
     and wp.status in ('active', 'trialing', 'past_due')
   limit 1;

  select coalesce(sum(size_bytes), 0)
    into v_used
    from kabinet.files
   where workspace_id = p_workspace_id;

  if v_limit is not null and (v_used + p_size_bytes) > v_limit then
    raise exception 'Workspace storage quota exceeded';
  end if;

  insert into kabinet.files (
    workspace_id,
    folder_id,
    original_name,
    object_key,
    bucket_id,
    mime_type,
    size_bytes,
    checksum_sha256,
    uploaded_by
  )
  values (
    p_workspace_id,
    p_folder_id,
    btrim(p_original_name),
    p_object_key,
    'kabinet-files',
    p_mime_type,
    p_size_bytes,
    p_checksum_sha256,
    v_uid
  )
  returning * into v_row;

  return v_row;
end;
$$;