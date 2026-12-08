import type Stripe from "stripe";

import { planFromStripePriceId } from "@/features/billing/lib/plans";
import { createServiceClient } from "@/lib/supabase/admin";
import type { MembershipPlan, MembershipStatus } from "@/types";

function mapStripeStatus(status: Stripe.Subscription.Status): MembershipStatus {
  switch (status) {
    case "trialing":
      return "trialing";
    case "active":
      return "active";
    case "past_due":
      return "past_due";
    case "canceled":
      return "canceled";
    case "unpaid":
      return "unpaid";
    default:
      return "inactive";
  }
}

function getSubscriptionPeriodEnd(subscription: Stripe.Subscription) {
  const itemEnd = subscription.items.data[0]?.current_period_end;
  const rootEnd =
    "current_period_end" in subscription
      ? (subscription.current_period_end as number | undefined)
      : undefined;
  const endsAt = itemEnd ?? rootEnd ?? null;
  return endsAt ? new Date(endsAt * 1000).toISOString() : null;
}

function getSubscriptionPriceId(subscription: Stripe.Subscription) {
  return subscription.items.data[0]?.price?.id ?? null;
}

export async function upsertMembershipFromSubscription(input: {
  userId: string;
  customerId: string;
  subscription: Stripe.Subscription;
}) {
  const supabase = createServiceClient();
  const priceId = getSubscriptionPriceId(input.subscription);
  const plan = planFromStripePriceId(priceId) as MembershipPlan;

  const { error } = await supabase.from("memberships").upsert(
    {
      user_id: input.userId,
      plan,
      status: mapStripeStatus(input.subscription.status),
      stripe_customer_id: input.customerId,
      stripe_subscription_id: input.subscription.id,
      stripe_price_id: priceId,
      current_period_end: getSubscriptionPeriodEnd(input.subscription),
      cancel_at_period_end: Boolean(input.subscription.cancel_at_period_end),
      updated_at: new Date().toISOString(),
    },
    { onConflict: "user_id" },
  );

  if (error) {
    throw new Error(error.message);
  }
}

export async function markMembershipCanceled(input: {
  userId?: string | null;
  subscriptionId?: string | null;
  customerId?: string | null;
}) {
  const supabase = createServiceClient();

  let query = supabase.from("memberships").update({
    status: "canceled" as const,
    plan: "free" as const,
    stripe_subscription_id: null,
    stripe_price_id: null,
    current_period_end: null,
    cancel_at_period_end: false,
    updated_at: new Date().toISOString(),
  });

  if (input.userId) {
    query = query.eq("user_id", input.userId);
  } else if (input.subscriptionId) {
    query = query.eq("stripe_subscription_id", input.subscriptionId);
  } else if (input.customerId) {
    query = query.eq("stripe_customer_id", input.customerId);
  } else {
    return;
  }

  const { error } = await query;
  if (error) {
    throw new Error(error.message);
  }
}

export async function recordPayment(input: {
  userId: string;
  amount: number;
  currency: string;
  status: "pending" | "succeeded" | "failed" | "refunded";
  description?: string;
  checkoutSessionId?: string;
  paymentIntentId?: string;
  invoiceId?: string;
  quoteId?: string;
  metadata?: Record<string, unknown>;
}) {
  const supabase = createServiceClient();

  const { data: membership } = await supabase
    .from("memberships")
    .select("id")
    .eq("user_id", input.userId)
    .maybeSingle();

  const payload = {
    user_id: input.userId,
    membership_id: membership?.id ?? null,
    quote_id: input.quoteId ?? null,
    amount: input.amount,
    currency: input.currency.toLowerCase(),
    status: input.status,
    stripe_checkout_session_id: input.checkoutSessionId ?? null,
    stripe_payment_intent_id: input.paymentIntentId ?? null,
    stripe_invoice_id: input.invoiceId ?? null,
    description: input.description ?? null,
    metadata: input.metadata ?? {},
  };

  if (input.checkoutSessionId) {
    const { data: existing } = await supabase
      .from("payments")
      .select("id")
      .eq("stripe_checkout_session_id", input.checkoutSessionId)
      .maybeSingle();

    if (existing?.id) {
      const { error } = await supabase
        .from("payments")
        .update(payload)
        .eq("id", existing.id);
      if (error) throw new Error(error.message);
      return;
    }
  }

  const { error } = await supabase.from("payments").insert(payload);
  if (error) {
    throw new Error(error.message);
  }
}
