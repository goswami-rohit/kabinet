import {
  pgSchema,
  uuid,
  text,
  bigint,
  boolean,
  timestamp,
  primaryKey,
  index,
  uniqueIndex,
  check,
} from "drizzle-orm/pg-core";
import { sql } from "drizzle-orm";

export const kabinet = pgSchema("kabinet");

export const profiles = kabinet.table("profiles", {
  userId: uuid("user_id").primaryKey(),
  displayName: text("display_name"),
  avatarUrl: text("avatar_url"),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow(),
});

export const workspaces = kabinet.table(
  "workspaces",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    name: text("name").notNull(),
    slug: text("slug").unique(),
    createdBy: uuid("created_by").notNull(),
    isPersonal: boolean("is_personal").notNull().default(true),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
    updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow(),
  },
  (t) => [index("idx_workspaces_created_by").on(t.createdBy)],
);

export const workspaceMembers = kabinet.table(
  "workspace_members",
  {
    workspaceId: uuid("workspace_id")
      .notNull()
      .references(() => workspaces.id, { onDelete: "cascade" }),
    userId: uuid("user_id").notNull(),
    role: text("role").notNull().default("member"),
    joinedAt: timestamp("joined_at", { withTimezone: true }).notNull().defaultNow(),
  },
  (t) => [
    primaryKey({ columns: [t.workspaceId, t.userId] }),
    index("idx_workspace_members_user").on(t.userId),
    check("chk_workspace_members_role", sql`role in ('owner', 'admin', 'member', 'viewer')`),
  ],
);

export const planCatalog = kabinet.table(
  "plan_catalog",
  {
    code: text("code").primaryKey(),
    name: text("name").notNull(),
    pricePaise: bigint("price_paise", { mode: "number" }),
    storageLimitBytes: bigint("storage_limit_bytes", { mode: "number" }),
    billingInterval: text("billing_interval"),
    isActive: boolean("is_active").notNull().default(true),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
    updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow(),
  },
  (t) => [check("chk_plan_catalog_code", sql`code in ('free', 'starter', 'growth', 'custom')`)],
);

export const workspacePlans = kabinet.table(
  "workspace_plans",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    workspaceId: uuid("workspace_id")
      .notNull()
      .references(() => workspaces.id, { onDelete: "cascade" }),
    planCode: text("plan_code")
      .notNull()
      .references(() => planCatalog.code),
    status: text("status").notNull().default("active"),
    startedAt: timestamp("started_at", { withTimezone: true }).notNull().defaultNow(),
    currentPeriodStart: timestamp("current_period_start", { withTimezone: true }),
    currentPeriodEnd: timestamp("current_period_end", { withTimezone: true }),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
    updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow(),
  },
  (t) => [
    index("idx_workspace_plans_workspace").on(t.workspaceId),
    uniqueIndex("uq_workspace_plans_active")
      .on(t.workspaceId)
      .where(sql`status in ('active', 'trialing', 'past_due')`),
    check(
      "chk_workspace_plans_status",
      sql`status in ('active', 'trialing', 'past_due', 'cancelled', 'expired')`,
    ),
  ],
);

export const folders = kabinet.table(
  "folders",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    workspaceId: uuid("workspace_id")
      .notNull()
      .references(() => workspaces.id, { onDelete: "cascade" }),
    parentId: uuid("parent_id"),
    name: text("name").notNull(),
    createdBy: uuid("created_by").notNull(),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
    updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow(),
  },
  (t) => [
    index("idx_folders_workspace_parent").on(t.workspaceId, t.parentId),
    check("chk_folders_name_nonempty", sql`length(btrim(name)) > 0`),
  ],
);

export const files = kabinet.table(
  "files",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    workspaceId: uuid("workspace_id")
      .notNull()
      .references(() => workspaces.id, { onDelete: "cascade" }),
    folderId: uuid("folder_id").references(() => folders.id, { onDelete: "set null" }),
    originalName: text("original_name").notNull(),
    objectKey: text("object_key").notNull().unique(),
    bucketId: text("bucket_id").notNull().default("kabinet-files"),
    mimeType: text("mime_type"),
    sizeBytes: bigint("size_bytes", { mode: "number" }).notNull(),
    checksumSha256: text("checksum_sha256"),
    uploadedBy: uuid("uploaded_by").notNull(),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
    updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow(),
  },
  (t) => [
    index("idx_files_workspace_created").on(t.workspaceId, t.createdAt),
    index("idx_files_folder").on(t.folderId),
    check("chk_files_size_nonneg", sql`size_bytes >= 0`),
  ],
);