export default function ContactPage() {
  return (
    <main className="mx-auto max-w-3xl space-y-4 px-6 py-16">
      <h1 className="text-3xl font-semibold tracking-tight">Contact</h1>
      <p className="text-muted-foreground">
        Email us at{" "}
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