// src/app/(auth)/login/page.tsx
export const instant = false;
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { LoginForm } from "@/components/auth/auth-forms";

function safeNext(val: string | undefined): string {
  if (!val || !val.startsWith("/") || val.startsWith("//")) return "/dashboard";
  return val;
}

export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ next?: string }>;
}) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  const { next } = await searchParams;
  const nextPath = safeNext(next);

  if (user) {
    redirect(nextPath);
  }

  return (
    <div className="space-y-6">
      <div className="space-y-1.5">
        <h1 className="text-2xl font-semibold tracking-tight">Log in</h1>
        <p className="text-sm text-muted-foreground">
          Access your Kabinet workspace.
        </p>
      </div>
      <LoginForm nextPath={nextPath} />
    </div>
  );
}