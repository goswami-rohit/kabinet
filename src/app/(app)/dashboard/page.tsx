// src/app/(app)/dashboard/page.tsx
import Link from "next/link";
import { FolderOpen, Plug, Upload } from "lucide-react";
import { getWorkspaceContext } from "@/lib/kabinet/queries";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { UploadButton } from "@/components/storage/upload-button";

function formatBytes(bytes: number | null | undefined): string {
  if (bytes == null) return "Custom";
  if (bytes === 0) return "0 B";
  const gib = bytes / 1024 ** 3;
  return gib >= 1 ? `${gib.toFixed(gib % 1 === 0 ? 0 : 1)} GiB` : `${(bytes / 1024 ** 2).toFixed(1)} MiB`;
}

export const instant = false;

export default async function DashboardPage() {
  const { user, workspace, summary } = await getWorkspaceContext();
  const label = user?.email?.split("@")[0] ?? "there";

  const used = summary?.used_bytes ?? 0;
  const limit = summary?.storage_limit_bytes ?? 5 * 1024 ** 3;
  const itemCount = summary?.file_count ?? 0;
  const planName = summary?.plan_name ?? "Free";

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">Welcome, {label}</h1>
          <p className="text-sm text-muted-foreground">
            {workspace?.name ?? "Personal Workspace"} · Role: {workspace?.role ?? "owner"}
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          {workspace ? (
            <UploadButton workspaceId={workspace.workspace_id} label="Upload" size="sm" />
          ) : (
            <Link href="/storage">
              <Button size="sm">
                <Upload className="mr-1.5 h-4 w-4" />
                Upload
              </Button>
            </Link>
          )}
          <Link href="/storage"><Button variant="outline" size="sm"><FolderOpen className="mr-1.5 h-4 w-4" />Browse storage</Button></Link>
          <Link href="/connections"><Button variant="outline" size="sm"><Plug className="mr-1.5 h-4 w-4" />Connect an AI client</Button></Link>
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="pb-2">
            <CardDescription>Storage used</CardDescription>
            <CardTitle className="text-xl">{formatBytes(used)} / {formatBytes(limit)}</CardTitle>
          </CardHeader>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardDescription>Files</CardDescription>
            <CardTitle className="text-xl">{itemCount}</CardTitle>
          </CardHeader>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardDescription>Current plan</CardDescription>
            <CardTitle className="text-xl">{planName}</CardTitle>
          </CardHeader>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardDescription>MCP connection</CardDescription>
            <CardTitle className="flex items-center gap-2 text-xl">
              <span>ChatGPT</span>
              <Badge variant="outline">Not connected</Badge>
            </CardTitle>
          </CardHeader>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="text-base">Recent files</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4 py-6">
          <p className="text-sm text-muted-foreground">
            Your workspace is ready. Upload your first document to start building your company knowledge repository.
          </p>
          {workspace ? (
            <UploadButton workspaceId={workspace.workspace_id} label="Upload your first file" size="default" />
          ) : (
            <Link href="/storage">
              <Button>Upload your first file</Button>
            </Link>
          )}
        </CardContent>
      </Card>
    </div>
  );
}