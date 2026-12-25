CREATE SCHEMA "kabinet";
--> statement-breakpoint
CREATE TABLE "kabinet"."files" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"workspace_id" uuid NOT NULL,
	"folder_id" uuid,
	"original_name" text NOT NULL,
	"object_key" text NOT NULL,
	"bucket_id" text DEFAULT 'kabinet-files' NOT NULL,
	"mime_type" text,
	"size_bytes" bigint NOT NULL,
	"checksum_sha256" text,
	"uploaded_by" uuid NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "files_object_key_unique" UNIQUE("object_key"),
	CONSTRAINT "chk_files_size_nonneg" CHECK (size_bytes >= 0)
);
--> statement-breakpoint
CREATE TABLE "kabinet"."folders" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"workspace_id" uuid NOT NULL,
	"parent_id" uuid,
	"name" text NOT NULL,
	"created_by" uuid NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "chk_folders_name_nonempty" CHECK (length(btrim(name)) > 0)
);
--> statement-breakpoint
CREATE TABLE "kabinet"."plan_catalog" (
	"code" text PRIMARY KEY NOT NULL,
	"name" text NOT NULL,
	"price_paise" bigint,
	"storage_limit_bytes" bigint,
	"billing_interval" text,
	"is_active" boolean DEFAULT true NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "chk_plan_catalog_code" CHECK (code in ('free', 'starter', 'growth', 'custom'))
);
--> statement-breakpoint
CREATE TABLE "kabinet"."profiles" (
	"user_id" uuid PRIMARY KEY NOT NULL,
	"display_name" text,
	"avatar_url" text,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "kabinet"."workspace_members" (
	"workspace_id" uuid NOT NULL,
	"user_id" uuid NOT NULL,
	"role" text DEFAULT 'member' NOT NULL,
	"joined_at" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "workspace_members_workspace_id_user_id_pk" PRIMARY KEY("workspace_id","user_id"),
	CONSTRAINT "chk_workspace_members_role" CHECK (role in ('owner', 'admin', 'member', 'viewer'))
);
--> statement-breakpoint
CREATE TABLE "kabinet"."workspace_plans" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"workspace_id" uuid NOT NULL,
	"plan_code" text NOT NULL,
	"status" text DEFAULT 'active' NOT NULL,
	"started_at" timestamp with time zone DEFAULT now() NOT NULL,
	"current_period_start" timestamp with time zone,
	"current_period_end" timestamp with time zone,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "chk_workspace_plans_status" CHECK (status in ('active', 'trialing', 'past_due', 'cancelled', 'expired'))
);
--> statement-breakpoint
CREATE TABLE "kabinet"."workspaces" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"name" text NOT NULL,
	"slug" text,
	"created_by" uuid NOT NULL,
	"is_personal" boolean DEFAULT true NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "workspaces_slug_unique" UNIQUE("slug")
);
--> statement-breakpoint
ALTER TABLE "kabinet"."files" ADD CONSTRAINT "files_workspace_id_workspaces_id_fk" FOREIGN KEY ("workspace_id") REFERENCES "kabinet"."workspaces"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "kabinet"."files" ADD CONSTRAINT "files_folder_id_folders_id_fk" FOREIGN KEY ("folder_id") REFERENCES "kabinet"."folders"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "kabinet"."folders" ADD CONSTRAINT "folders_workspace_id_workspaces_id_fk" FOREIGN KEY ("workspace_id") REFERENCES "kabinet"."workspaces"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "kabinet"."workspace_members" ADD CONSTRAINT "workspace_members_workspace_id_workspaces_id_fk" FOREIGN KEY ("workspace_id") REFERENCES "kabinet"."workspaces"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "kabinet"."workspace_plans" ADD CONSTRAINT "workspace_plans_workspace_id_workspaces_id_fk" FOREIGN KEY ("workspace_id") REFERENCES "kabinet"."workspaces"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "kabinet"."workspace_plans" ADD CONSTRAINT "workspace_plans_plan_code_plan_catalog_code_fk" FOREIGN KEY ("plan_code") REFERENCES "kabinet"."plan_catalog"("code") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
CREATE INDEX "idx_files_workspace_created" ON "kabinet"."files" USING btree ("workspace_id","created_at");--> statement-breakpoint
CREATE INDEX "idx_files_folder" ON "kabinet"."files" USING btree ("folder_id");--> statement-breakpoint
CREATE INDEX "idx_folders_workspace_parent" ON "kabinet"."folders" USING btree ("workspace_id","parent_id");--> statement-breakpoint
CREATE INDEX "idx_workspace_members_user" ON "kabinet"."workspace_members" USING btree ("user_id");--> statement-breakpoint
CREATE INDEX "idx_workspace_plans_workspace" ON "kabinet"."workspace_plans" USING btree ("workspace_id");--> statement-breakpoint
CREATE UNIQUE INDEX "uq_workspace_plans_active" ON "kabinet"."workspace_plans" USING btree ("workspace_id") WHERE status in ('active', 'trialing', 'past_due');--> statement-breakpoint
CREATE INDEX "idx_workspaces_created_by" ON "kabinet"."workspaces" USING btree ("created_by");