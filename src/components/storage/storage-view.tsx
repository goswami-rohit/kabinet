"use client";

import { useState } from "react";
import Link from "next/link";
import {
  FolderPlus,
  LayoutGrid,
  List,
  Upload,
  ChevronRight,
} from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Alert, AlertDescription } from "@/components/ui/alert";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Card, CardContent } from "@/components/ui/card";
import type { FolderRow, FileRow } from "@/lib/kabinet/queries";
import { UploadButton } from "./upload-button";

export function StorageView({
  workspaceId,
  folderId,
  workspaceName = "Personal Workspace",
  planName = "Free",
  usedBytes = 0,
  limitBytes = 5 * 1024 ** 3,
  folders = [],
  files = [],
}: {
  workspaceId?: string;
  folderId?: string;
  workspaceName?: string;
  planName?: string;
  usedBytes?: number;
  limitBytes?: number | null;
  folders?: FolderRow[];
  files?: FileRow[];
}) {
  const [viewMode, setViewMode] = useState<"list" | "grid">("list");

  function notifyPlaceholder(action: string) {
    toast.info(`${action} is a Phase 2 placeholder. No file was modified.`);
  }

  return (
    <div className="space-y-5">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <nav aria-label="Folder breadcrumbs" className="flex items-center gap-1.5 text-sm">
            <Link href="/storage" className="font-medium hover:underline">
              Storage
            </Link>
            {folderId && (
              <>
                <ChevronRight className="h-4 w-4 text-muted-foreground" />
                <span className="truncate text-muted-foreground">{folderId}</span>
              </>
            )}
          </nav>
          <p className="mt-1 text-xs text-muted-foreground">
            Phase 1 UI shell — uploads, permissions, and signed downloads are not connected yet.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={() => notifyPlaceholder("New folder")}
          >
            <FolderPlus className="mr-1.5 h-4 w-4" />
            New folder
          </Button>
          {workspaceId ? (
            <UploadButton workspaceId={workspaceId} folderId={folderId ?? null} label="Upload" size="sm" />
          ) : (
            <Button type="button" size="sm" disabled>
              <Upload className="mr-1.5 h-4 w-4" />
              Upload
            </Button>
          )}
          <div className="inline-flex rounded-md border border-border p-0.5">
            <Button
              type="button"
              variant={viewMode === "list" ? "secondary" : "ghost"}
              size="icon-sm"
              aria-label="List view"
              onClick={() => setViewMode("list")}
            >
              <List className="h-4 w-4" />
            </Button>
            <Button
              type="button"
              variant={viewMode === "grid" ? "secondary" : "ghost"}
              size="icon-sm"
              aria-label="Grid view"
              onClick={() => setViewMode("grid")}
            >
              <LayoutGrid className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </div>

      <Alert>
        <AlertDescription>
          Storage operations are disabled as placeholders in Phase 1 until backend permissions and object storage are wired.
        </AlertDescription>
      </Alert>

      {viewMode === "list" ? (
        <div className="rounded-lg border border-border bg-card">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Name</TableHead>
                <TableHead>Type</TableHead>
                <TableHead>Size</TableHead>
                <TableHead>Last modified</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              <TableRow>
                <TableCell colSpan={5} className="h-36 text-center text-sm text-muted-foreground">
                  Your workspace is ready. Upload your first document to start building your company knowledge repository.
                </TableCell>
              </TableRow>
            </TableBody>
          </Table>
        </div>
      ) : (
        <Card>
          <CardContent className="flex h-36 items-center justify-center p-6 text-sm text-muted-foreground">
            No folders or files in this view yet.
          </CardContent>
        </Card>
      )}
    </div>
  );
}