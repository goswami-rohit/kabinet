import { Plug, ShieldAlert } from "lucide-react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Alert, AlertDescription } from "@/components/ui/alert";

export default function ConnectionsPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">Connections</h1>
        <p className="text-sm text-muted-foreground">
          Manage AI client access. Connection state is strictly read from verified backend state in Phase 3.
        </p>
      </div>

      <Card className="max-w-2xl">
        <CardHeader className="flex flex-row items-start justify-between gap-4">
          <div className="flex items-start gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-accent text-accent-foreground">
              <Plug className="h-5 w-5" />
            </div>
            <div>
              <CardTitle className="text-lg">ChatGPT</CardTitle>
              <CardDescription>
                Read permitted information from your Kabinet workspace through MCP.
              </CardDescription>
            </div>
          </div>
          <Badge variant="outline">Not connected</Badge>
        </CardHeader>
        <CardContent className="space-y-4 text-sm">
          <div className="rounded-md border border-border bg-muted/50 px-3 py-2 font-mono text-xs">
            Planned endpoint: https://mcp.kabinet.brixta.site/mcp
          </div>

          <ol className="list-decimal space-y-1.5 pl-5 text-muted-foreground">
            <li>Sign in to Kabinet and verify which workspace documents you intend to expose.</li>
            <li>Open ChatGPT connector setup once MCP OAuth discovery is enabled for Kabinet.</li>
            <li>Enter the MCP endpoint and complete consent using ChatGPT&apos;s own redirect URI.</li>
            <li>Confirm read-only retrieval only; no upload, edit, move, rename, or delete tools are exposed.</li>
          </ol>

          <Alert>
            <ShieldAlert className="h-4 w-4" />
            <AlertDescription>
              How to connect: OAuth consent and MCP bearer token validation are not live in Phase 1. Raw tokens are never displayed in Kabinet.
            </AlertDescription>
          </Alert>
        </CardContent>
      </Card>
    </div>
  );
}