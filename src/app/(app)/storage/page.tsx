import { redirect } from "next/navigation";
import { getWorkspaceContext, listStorageEntries } from "@/lib/kabinet/queries";
import { StorageView } from "@/components/storage/storage-view";

export const instant = false;

export default async function StoragePage() {
  const { user, workspace, summary } = await getWorkspaceContext();

  if (!user) {
    redirect("/login?next=/storage");
  }

  let folders: Awaited<ReturnType<typeof listStorageEntries>>["folders"] = [];
  let files: Awaited<ReturnType<typeof listStorageEntries>>["files"] = [];

  if (workspace) {
    try {
      const entries = await listStorageEntries(workspace.workspace_id);
      folders = entries.folders;
      files = entries.files;
    } catch {
      // Keeps Phase 1 usable if PostgREST hasn't exposed kabinet yet.
    }
  }

  return (
    <StorageView
      workspaceId={workspace?.workspace_id}
      workspaceName={workspace?.name ?? "Personal Workspace"}
      planName={summary?.plan_name ?? "Free"}
      usedBytes={summary?.used_bytes ?? 0}
      limitBytes={summary?.storage_limit_bytes ?? 5 * 1024 ** 3}
      folders={folders}
      files={files}
    />
  );
}