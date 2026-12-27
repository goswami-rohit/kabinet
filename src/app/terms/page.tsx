export default function TermsPage() {
  return (
    <main className="mx-auto max-w-3xl space-y-6 px-6 py-16">
      <h1 className="text-3xl font-semibold tracking-tight">Terms of Service</h1>
      <p className="text-xs text-muted-foreground">
        Last updated: December 27, 2026
      </p>

      <section className="space-y-2">
        <h2 className="text-lg font-medium">1. Accounts and workspaces</h2>
        <p className="text-sm text-muted-foreground leading-relaxed">
          You are responsible for maintaining the confidentiality of your login
          credentials and for activity performed inside your workspace. New
          accounts start on the Free plan with a 5 GiB storage allowance.
        </p>
      </section>

      <section className="space-y-2">
        <h2 className="text-lg font-medium">2. Acceptable use</h2>
        <p className="text-sm text-muted-foreground leading-relaxed">
          Do not upload unlawful content, malware, or material that violates
          third-party rights. We may suspend accounts that abuse storage quotas
          or attempt to bypass access controls.
        </p>
      </section>

      <section className="space-y-2">
        <h2 className="text-lg font-medium">3. Service availability</h2>
        <p className="text-sm text-muted-foreground leading-relaxed">
          Kabinet is provided on an as-is basis while features are actively
          developed. Please keep independent backups of critical files.
        </p>
      </section>

      <section className="space-y-2">
        <h2 className="text-lg font-medium">4. Contact</h2>
        <p className="text-sm text-muted-foreground leading-relaxed">
          Questions about these terms can be sent to{" "}
          <a
            href="mailto:connect@brixta.site"
            className="font-medium text-primary hover:underline"
          >
            connect@brixta.site
          </a>
          .
        </p>
      </section>
    </main>
  );
}