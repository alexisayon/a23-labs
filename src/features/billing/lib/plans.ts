import type { BillingPlan, MembershipPlan } from "@/types";

export const billingPlans: BillingPlan[] = [
  {
    id: "starter",
    name: "Starter",
    description: "Ideal para operar un canal digital básico.",
    priceLabel: "$999 MXN/mes",
    features: ["WhatsApp logs", "Citas", "1 cotizador"],
    priceEnvKey: "STRIPE_PRICE_STARTER",
  },
  {
    id: "growth",
    name: "Growth",
    description: "Para equipos que ya automatizan operaciones.",
    priceLabel: "$1,999 MXN/mes",
    features: ["Todo Starter", "Webhooks ilimitados", "Google Calendar"],
    priceEnvKey: "STRIPE_PRICE_GROWTH",
  },
  {
    id: "scale",
    name: "Scale",
    description: "Suite completa para agencias y operaciones multi-cliente.",
    priceLabel: "$3,499 MXN/mes",
    features: ["Todo Growth", "Prioridad soporte", "Multi-workspace"],
    priceEnvKey: "STRIPE_PRICE_SCALE",
  },
];

export function getStripePriceId(planId: Exclude<MembershipPlan, "free">) {
  const plan = billingPlans.find((item) => item.id === planId);
  if (!plan) return null;
  const value = process.env[plan.priceEnvKey];
  return value && value.length > 0 ? value : null;
}

export function planFromStripePriceId(
  priceId: string | null | undefined,
): MembershipPlan {
  if (!priceId) return "free";
  for (const plan of billingPlans) {
    if (process.env[plan.priceEnvKey] === priceId) {
      return plan.id;
    }
  }
  return "free";
}
