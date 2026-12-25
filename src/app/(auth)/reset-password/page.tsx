// src/app/(auth)/reset-password/page.tsx
import { ResetPasswordForm } from "@/components/auth/auth-forms";

export default function ResetPasswordPage() {
  return (
    <div className="space-y-6">
      <div className="space-y-1.5">
        <h1 className="text-2xl font-semibold tracking-tight">Set new password</h1>
        <p className="text-sm text-muted-foreground">
          Choose a new password for your Kabinet account.
        </p>
      </div>
      <ResetPasswordForm />
    </div>
  );
}