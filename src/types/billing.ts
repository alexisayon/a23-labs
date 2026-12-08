export type MembershipPlan = "free" | "starter" | "growth" | "scale";
export type MembershipStatus =
  | "inactive"
  | "trialing"
  | "active"
  | "past_due"
  | "canceled"
  | "unpaid";
export type PaymentStatus = "pending" | "succeeded" | "failed" | "refunded";

export type Membership = {
  id: string;
  user_id: string;
  plan: MembershipPlan;
  status: MembershipStatus;
  stripe_customer_id: string | null;
  stripe_subscription_id: string | null;
  stripe_price_id: string | null;
  current_period_end: string | null;
  cancel_at_period_end: boolean;
  updated_at: string;
  created_at: string;
};

export type Payment = {
  id: string;
  user_id: string;
  membership_id: string | null;
  quote_id: string | null;
  amount: number;
  currency: string;
  status: PaymentStatus;
  stripe_checkout_session_id: string | null;
  stripe_payment_intent_id: string | null;
  stripe_invoice_id: string | null;
  description: string | null;
  metadata: Record<string, unknown>;
  created_at: string;
};

export type BillingPlan = {
  id: Exclude<MembershipPlan, "free">;
  name: string;
  description: string;
  priceLabel: string;
  features: string[];
  priceEnvKey: string;
};
