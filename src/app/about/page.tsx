export default function AboutPage() {
  return (
    <main className="mx-auto max-w-3xl space-y-6 px-6 py-16">
      <h1 className="text-3xl font-semibold tracking-tight">About Kabinet</h1>
      <p className="text-muted-foreground leading-relaxed">
        Kabinet is a structured company knowledge repository built by Brixta. It
        gives teams a single workspace to store, organize, and manage internal
        documents with private cloud storage and upcoming AI client
        integrations.
      </p>
      <p className="text-muted-foreground leading-relaxed">
        This release focuses on email/password workspace onboarding,
        workspace-scoped folder and file storage, and clean foundations for
        future Model Context Protocol (MCP) connections.
      </p>
      <p className="text-sm text-muted-foreground">
        Questions? Reach us at{" "}
        <a
          href="mailto:connect@brixta.site"
          className="font-medium text-primary hover:underline"
        >
          connect@brixta.site
        </a>
        .
      </p>
    </main>
  );
}