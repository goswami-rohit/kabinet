export const instant = false;

import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import {
  SidebarInset,
  SidebarProvider,
  SidebarTrigger,
} from "@/components/ui/sidebar";
import { Separator } from "@/components/ui/separator";
import { AppSidebar } from "@/components/dashboard/app-sidebar";

export default async function AppLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/login?next=/dashboard");
  }

  let fullName: string | null =
    (user.user_metadata?.full_name as string | undefined) ?? null;
  let workspaceName = "My Workspace";

  try {
    const kabinet = supabase.schema("kabinet");
    const { data: profile } = await kabinet
      .from("profiles")
      .select("full_name")
      .eq("id", user.id)
      .maybeSingle();

    if (profile?.full_name) {
      fullName = profile.full_name;
    }

    const { data: membership } = await kabinet
      .from("workspace_members")
      .select("workspace_id")
      .eq("user_id", user.id)
      .limit(1)
      .maybeSingle();

    if (membership?.workspace_id) {
      const { data: workspace } = await kabinet
        .from("workspaces")
        .select("name")
        .eq("id", membership.workspace_id)
        .maybeSingle();

      if (workspace?.name) {
        workspaceName = workspace.name;
      }
    }
  } catch {
    // Before kabinet schema is migrated, keep auth shell working safely.
  }

  return (
    <SidebarProvider>
      <AppSidebar
        userEmail={user.email ?? ""}
        fullName={fullName}
        workspaceName={workspaceName}
      />
      <SidebarInset className="min-w-0">
        <header className="sticky top-0 z-30 flex h-14 items-center gap-3 border-b border-border bg-background/95 px-4 backdrop-blur-sm">
          <SidebarTrigger className="-ml-1" />
          <Separator orientation="vertical" className="h-4" />
          <span className="text-sm font-medium text-foreground">
            Kabinet Workspace
          </span>
        </header>
        <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-6 sm:px-6">
          {children}
        </main>
      </SidebarInset>
    </SidebarProvider>
  );
}