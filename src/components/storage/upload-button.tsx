"use client";

import { useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { Upload, Loader2 } from "lucide-react";
import { toast } from "sonner";
import { createClient } from "@/lib/supabase/client";
import { Button } from "@/components/ui/button";

export function UploadButton({
  workspaceId,
  folderId = null,
  label = "Upload",
  size = "sm",
}: {
  workspaceId?: string;
  folderId?: string | null;
  label?: string;
  size?: "default" | "sm" | "lg";
}) {
  const inputRef = useRef<HTMLInputElement>(null);
  const router = useRouter();
  const [uploading, setUploading] = useState(false);

  async function handleFiles(fileList: FileList | null) {
    if (!fileList || fileList.length === 0) return;
    setUploading(true);

    const supabase = createClient();
    const db = supabase.schema("kabinet");
    let uploaded = 0;

    try {
      for (const file of Array.from(fileList)) {
        const objectId = crypto.randomUUID();
        const folderSegment = folderId ?? "root";
        const objectKey = `${workspaceId}/${folderSegment}/${objectId}`;

        const { error: uploadError } = await supabase.storage
          .from("kabinet-files")
          .upload(objectKey, file, {
            contentType: file.type || "application/octet-stream",
            upsert: false,
          });

        if (uploadError) throw uploadError;

        const { error: rpcError } = await db.rpc("register_file", {
          p_workspace_id: workspaceId,
          p_folder_id: folderId,
          p_original_name: file.name,
          p_object_key: objectKey,
          p_mime_type: file.type || "application/octet-stream",
          p_size_bytes: file.size,
        });

        if (rpcError) {
          await supabase.storage.from("kabinet-files").remove([objectKey]);
          throw rpcError;
        }

        uploaded += 1;
      }

      toast.success(`Uploaded ${uploaded} file${uploaded === 1 ? "" : "s"}.`);
      router.refresh();
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Upload failed.");
    } finally {
      setUploading(false);
      if (inputRef.current) inputRef.current.value = "";
    }
  }

  return (
    <>
      <input
        ref={inputRef}
        type="file"
        multiple
        className="hidden"
        onChange={(e) => void handleFiles(e.target.files)}
      />
      <Button
        size={size}
        disabled={uploading}
        onClick={() => inputRef.current?.click()}
      >
        {uploading ? (
          <Loader2 className="mr-1.5 h-4 w-4 animate-spin" />
        ) : (
          <Upload className="mr-1.5 h-4 w-4" />
        )}
        {uploading ? "Uploading..." : label}
      </Button>
    </>
  );
}