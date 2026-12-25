import Link from "next/link";
import { Button } from "@/components/ui/button";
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

export default function PricingPage() {
  return (
    <div className="mx-auto max-w-6xl space-y-8 px-4 py-14 sm:px-6">
      <div className="max-w-2xl space-y-2">
        <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">
          Pricing &amp; storage allowances
        </h1>
        <p className="text-sm text-muted-foreground sm:text-base">
          All new users receive the Free plan automatically at sign-up. Billing interval confirmation is pending.
        </p>
      </div>

      <Alert>
        <AlertDescription>
          Billing setup is not live yet. Listed INR prices do not assume a billing period until confirmed by Brixta.
        </AlertDescription>
      </Alert>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {PLANS.map((plan) => (
          <Card key={plan.code} className="flex flex-col justify-between">
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle className="text-lg">{plan.name}</CardTitle>
                {plan.code === "free" && <Badge>Default</Badge>}
              </div>
              <p className="pt-2 text-3xl font-semibold tracking-tight">
                {plan.price}
              </p>
              <CardDescription>Included storage: {plan.storage}</CardDescription>
            </CardHeader>
            <CardContent className="space-y-5">
              <p className="text-sm text-muted-foreground">{plan.summary}</p>
              {plan.code === "custom" ? (
                <Link href="/#contact" className="block">
                  <Button variant="outline" className="w-full">
                    Contact us
                  </Button>
                </Link>
              ) : (
                <Link href="/signup" className="block">
                  <Button
                    variant={plan.code === "free" ? "default" : "outline"}
                    className="w-full"
                  >
                    {plan.code === "free" ? "Start with Free" : "Select in app later"}
                  </Button>
                </Link>
              )}
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}