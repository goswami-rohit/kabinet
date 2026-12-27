// src/app/(app)/storage/[folderId]/page.tsx
import { redirect } from "next/navigation";
import { getWorkspaceContext, listStorageEntries } from "@/lib/kabinet/queries";
import { StorageView } from "@/components/storage/storage-view";

export const instant = false;

export default async function StorageFolderPage({
  params,
}: {
  params: Promise<{ folderId: string }>;
}) {
  const { folderId } = await params;
  const { user, workspace, summary } = await getWorkspaceContext();

  if (!user) {
    redirect(`/login?next=${encodeURIComponent(`/storage/${folderId}`)}`);
  }

  let folders: Awaited<ReturnType<typeof listStorageEntries>>["folders"] = [];
  let files: Awaited<ReturnType<typeof listStorageEntries>>["files"] = [];

  if (workspace) {
    try {
      const entries = await listStorageEntries(workspace.workspace_id, folderId);
      folders = entries.folders;
      files = entries.files;
    } catch {
      // Keeps Phase 1 usable if PostgREST hasn't exposed kabinet yet.
    }
  }

  return (
    <StorageView
      workspaceId={workspace?.workspace_id}
      folderId={folderId}
      workspaceName={workspace?.name ?? "Personal Workspace"}
      planName={summary?.plan_name ?? "Free"}
      usedBytes={summary?.used_bytes ?? 0}
      limitBytes={summary?.storage_limit_bytes ?? 5 * 1024 ** 3}
      folders={folders}
      files={files}
    />
  );
}