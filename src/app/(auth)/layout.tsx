// src/app/(auth)/layout.tsx
import Link from "next/link";
import { KabinetLogo } from "@/components/shared/kabinet-logo";

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-screen flex-col justify-between bg-background px-4 py-8">
      <header className="mx-auto w-full max-w-md">
        <Link href="/">
          <KabinetLogo />
        </Link>
      </header>

      <main className="mx-auto my-8 w-full max-w-md rounded-xl border border-border bg-card p-6 shadow-xs sm:p-8">
        {children}
      </main>

      <footer className="mx-auto w-full max-w-md text-center text-xs text-muted-foreground">
        Brixta · kabinet.brixta.site
      </footer>
    </div>
  );
}