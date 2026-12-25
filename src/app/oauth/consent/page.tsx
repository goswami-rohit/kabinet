import Link from "next/link";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";

export default function OAuthConsentPlaceholderPage() {
  return (
    <div className="mx-auto flex min-h-screen max-w-lg flex-col justify-center px-4 py-12">
      <Alert>
        <AlertTitle>OAuth consent not enabled in Phase 1</AlertTitle>
        <AlertDescription className="mt-2 space-y-4">
          <p>
            Kabinet's Supabase OAuth consent UI and read-only MCP token validation are scheduled for Phase 3.
          </p>
          <Link href="/connections">
            <Button variant="outline" size="sm">
              Back to Connections
            </Button>
          </Link>
        </AlertDescription>
      </Alert>
    </div>
  );
}