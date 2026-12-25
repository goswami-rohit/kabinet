import { Resend } from "resend";

let resendClient: Resend | null = null;

export function getResendClient(): Resend | null {
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) return null;
  if (!resendClient) {
    resendClient = new Resend(apiKey);
  }
  return resendClient;
}

export async function sendWelcomeEmail(to: string) {
  const resend = getResendClient();
  const from = process.env.RESEND_FROM_EMAIL;
  if (!resend || !from) return { skipped: true as const };

  const { data, error } = await resend.emails.send({
    from,
    to,
    subject: "Welcome to Kabinet",
    text: [
      "Your Kabinet account is ready.",
      "Default allowance: Free plan (5 GB).",
      "Workspace: https://kabinet.brixta.site/dashboard",
      "Planned read-only MCP endpoint: https://mcp.kabinet.brixta.site/mcp",
    ].join("\n"),
  });

  if (error) {
    return { skipped: false as const, error: error.message };
  }
  return { skipped: false as const, id: data?.id };
}