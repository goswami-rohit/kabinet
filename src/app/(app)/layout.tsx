import { Suspense } from "react";
import { connection } from "next/server";
import { redirect } from "next/navigation";
import {
  SidebarInset,
  SidebarProvider,
  SidebarTrigger,
} from "@/components/ui/sidebar";
import { Separator } from "@/components/ui/separator";
import { AppSidebar } from "@/components/dashboard/app-sidebar";
import { getWorkspaceContext } from "@/lib/kabinet/queries";
import { createClient } from "@/lib/supabase/server";

function ShellFallback() {
  return (
    <SidebarProvider>
      <div className="hidden w-64 shrink-0 border-r border-border bg-sidebar md:block" />
      <SidebarInset className="min-w-0">
        <header className="sticky top-0 z-30 flex h-14 items-center gap-3 border-b border-border bg-background/95 px-4 backdrop-blur-sm">
          <SidebarTrigger className="-ml-1" />
          <Separator orientation="vertical" className="h-4" />
          <span className="text-sm font-medium text-foreground">
            Kabinet Workspace
          </span>
        </header>
        <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-6 sm:px-6">
          <div className="animate-pulse space-y-4">
            <div className="h-8 w-48 rounded bg-muted" />
            <div className="h-24 rounded bg-muted" />
            <div className="h-40 rounded bg-muted" />
          </div>
        </main>
      </SidebarInset>
    </SidebarProvider>
  );
}

async function AuthenticatedShell({ children }: { children: React.ReactNode }) {
  await connection();

  const { user, workspace } = await getWorkspaceContext();

  if (!user) {
    redirect("/login?next=/dashboard");
  }

  let displayName: string | null =
    (user.user_metadata?.full_name as string | undefined) ?? null;

  try {
    const supabase = await createClient();
    const { data: profile } = await supabase
      .schema("kabinet")
      .from("profiles")
      .select("display_name")
      .eq("user_id", user.id)
      .maybeSingle();

    if (profile?.display_name) {
      displayName = profile.display_name;
    }
  } catch {
    // Keep auth shell working before profile rows exist.
  }

  return (
    <SidebarProvider>
      <AppSidebar
        userEmail={user.email ?? ""}
        fullName={displayName}
        workspaceName={workspace?.name ?? "Personal Workspace"}
      />
      <SidebarInset className="min-w-0">
        <header className="sticky top-0 z-30 flex h-14 items-center gap-3 border-b border-border bg-background/95 px-4 backdrop-blur-sm">
          <SidebarTrigger className="-ml-1" />
          <Separator orientation="vertical" className="h-4" />
          <span className="text-sm font-medium text-foreground">
            {workspace?.name ?? "Kabinet Workspace"}
          </span>
        </header>
        <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-6 sm:px-6">
          {children}
        </main>
      </SidebarInset>
    </SidebarProvider>
  );
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <Suspense fallback={<ShellFallback />}>
      <AuthenticatedShell>{children}</AuthenticatedShell>
    </Suspense>
  );
}