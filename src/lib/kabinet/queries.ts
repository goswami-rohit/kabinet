import { cache } from "react";
import { connection } from "next/server";
import { createClient } from "@/lib/supabase/server";

export interface WorkspaceSummary {
  workspace_id: string;
  name: string;
  slug: string | null;
  is_personal: boolean;
  role: string;
  plan_code: string | null;
  plan_name: string | null;
  storage_limit_bytes: number | null;
}

export interface StorageSummary {
  plan_code: string;
  plan_name: string;
  storage_limit_bytes: number | null;
  used_bytes: number;
  remaining_bytes: number | null;
  file_count: number;
}

export interface FolderRow {
  id: string;
  workspace_id: string;
  parent_id: string | null;
  name: string;
  updated_at: string;
}

export interface FileRow {
  id: string;
  workspace_id: string;
  folder_id: string | null;
  original_name: string;
  mime_type: string | null;
  size_bytes: number;
  updated_at: string;
}

export const getWorkspaceContext = cache(async () => {
  await connection();

  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return { user: null, workspace: null, summary: null };
  }

  const db = supabase.schema("kabinet");
  const { data: workspaces, error: wsError } = await db.rpc("list_my_workspaces");
  console.log("list_my_workspaces:", { userId: user.id, workspaces, wsError });

  const workspace =
    ((workspaces as WorkspaceSummary[] | null) ?? [])[0] ?? null;

  let summary: StorageSummary | null = null;

  if (workspace) {
    const { data } = await db.rpc("get_storage_summary", {
      p_workspace_id: workspace.workspace_id,
    });

    summary = ((data as StorageSummary[] | null) ?? [])[0] ?? null;
  }

  return { user, workspace, summary };
});

export const listStorageEntries = cache(
  async (workspaceId: string, folderId?: string) => {
    await connection();

    const supabase = await createClient();
    const db = supabase.schema("kabinet");

    let folderQuery = db
      .from("folders")
      .select("id, workspace_id, parent_id, name, updated_at")
      .eq("workspace_id", workspaceId)
      .order("name", { ascending: true });

    let fileQuery = db
      .from("files")
      .select(
        "id, workspace_id, folder_id, original_name, mime_type, size_bytes, updated_at",
      )
      .eq("workspace_id", workspaceId)
      .order("updated_at", { ascending: false });

    folderQuery = folderId
      ? folderQuery.eq("parent_id", folderId)
      : folderQuery.is("parent_id", null);

    fileQuery = folderId
      ? fileQuery.eq("folder_id", folderId)
      : fileQuery.is("folder_id", null);

    const [{ data: folders }, { data: files }] = await Promise.all([
      folderQuery,
      fileQuery,
    ]);

    return {
      folders: (folders as FolderRow[] | null) ?? [],
      files: (files as FileRow[] | null) ?? [],
    };
  },
);