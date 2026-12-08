"use client";

import { useTransition } from "react";
import { toast } from "sonner";
import { Check } from "lucide-react";

import {
  createBillingPortalSessionAction,
  createCheckoutSessionAction,
} from "@/features/billing/actions/billing";
import { billingPlans } from "@/features/billing/lib/plans";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import type { Membership, MembershipPlan } from "@/types";

export function PlanCards({
  membership,
  stripeReady,
}: {
  membership: Membership | null;
  stripeReady: boolean;
}) {
  const [isPending, startTransition] = useTransition();

  function subscribe(planId: Exclude<MembershipPlan, "free">) {
    startTransition(async () => {
      const result = await createCheckoutSessionAction(planId);
      if (result?.error) {
        toast.error(result.error);
      }
    });
  }

  function openPortal() {
    startTransition(async () => {
      const result = await createBillingPortalSessionAction();
      if (result?.error) {
        toast.error(result.error);
      }
    });
  }

  const isActive =
    membership?.status === "active" || membership?.status === "trialing";

  return (
    <div className="grid gap-4 lg:grid-cols-3">
      {billingPlans.map((plan) => {
        const current = membership?.plan === plan.id && isActive;
        return (
          <Card
            key={plan.id}
            className={current ? "border-primary shadow-sm" : undefined}
          >
            <CardHeader>
              <div className="flex items-center justify-between gap-2">
                <CardTitle>{plan.name}</CardTitle>
                {current ? <Badge>Actual</Badge> : null}
              </div>
              <CardDescription>{plan.description}</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-2xl font-semibold tracking-tight">
                {plan.priceLabel}
              </p>
              <ul className="space-y-2 text-sm text-muted-foreground">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-2">
                    <Check className="mt-0.5 size-4 shrink-0 text-foreground" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
            <CardFooter>
              {current ? (
                <Button
                  type="button"
                  variant="outline"
                  className="w-full"
                  disabled={isPending || !stripeReady}
                  onClick={openPortal}
                >
                  Administrar suscripción
                </Button>
              ) : (
                <Button
                  type="button"
                  className="w-full"
                  disabled={isPending || !stripeReady}
                  onClick={() => subscribe(plan.id)}
                >
                  {isPending ? "Redirigiendo…" : "Suscribirse"}
                </Button>
              )}
            </CardFooter>
          </Card>
        );
      })}
    </div>
  );
}
