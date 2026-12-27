export default function PrivacyPage() {
  return (
    <main className="mx-auto max-w-3xl space-y-6 px-6 py-16">
      <h1 className="text-3xl font-semibold tracking-tight">Privacy Policy</h1>
      <p className="text-xs text-muted-foreground">
        Last updated: December 27, 2026
      </p>

      <section className="space-y-2">
        <h2 className="text-lg font-medium">1. Data we collect</h2>
        <p className="text-sm text-muted-foreground leading-relaxed">
          When you create an account, we store your email address, profile
          metadata, workspace memberships, and metadata about the folders and
          files you upload (name, size, MIME type, and timestamps).
        </p>
      </section>

      <section className="space-y-2">
        <h2 className="text-lg font-medium">2. Storage and security</h2>
        <p className="text-sm text-muted-foreground leading-relaxed">
          Uploaded files are stored in a private object storage bucket scoped to
          your workspace. Access is enforced through authenticated session
          cookies (JWT) and database row-level security policies.
        </p>
      </section>

      <section className="space-y-2">
        <h2 className="text-lg font-medium">3. Cookies and sessions</h2>
        <p className="text-sm text-muted-foreground leading-relaxed">
          We use essential authentication cookies to keep you signed in and
          refresh your session tokens.
        </p>
      </section>

      <section className="space-y-2">
        <h2 className="text-lg font-medium">4. Contact</h2>
        <p className="text-sm text-muted-foreground leading-relaxed">
          For data requests or privacy questions, email{" "}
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