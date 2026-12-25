import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { PLANS } from "@/lib/plans";

export default function PlansPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">Plans</h1>
        <p className="text-sm text-muted-foreground">
          Current workspace allowance and approved Kabinet plan tiers.
        </p>
      </div>

      <Alert>
        <AlertDescription>
          Billing setup coming soon. Checkout, invoices, and billing intervals are not active in Phase 1.
        </AlertDescription>
      </Alert>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {PLANS.map((plan) => (
          <Card key={plan.code}>
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle className="text-base">{plan.name}</CardTitle>
                {plan.code === "free" && <Badge>Current plan</Badge>}
              </div>
              <p className="pt-2 text-2xl font-semibold">{plan.price}</p>
              <CardDescription>Allowance: {plan.storage}</CardDescription>
            </CardHeader>
            <CardContent className="text-xs text-muted-foreground">
              {plan.summary}
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}