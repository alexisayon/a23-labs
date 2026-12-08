"use server";

import { redirect } from "next/navigation";

import { getStripePriceId } from "@/features/billing/lib/plans";
import { getSiteUrl, getStripe, isStripeConfigured } from "@/features/billing/lib/stripe";
import { createClient } from "@/lib/supabase/server";
import { createServiceClient } from "@/lib/supabase/admin";
import type { Membership, MembershipPlan, Payment } from "@/types";

export type BillingActionResult = {
  error: string | null;
  url?: string;
};

async function requireUser() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    throw new Error("No autenticado");
  }

  return { supabase, user };
}

async function ensureMembershipRow(userId: string, email: string | undefined) {
  const admin = createServiceClient();
  const { data } = await admin
    .from("memberships")
    .select(
      "id, user_id, plan, status, stripe_customer_id, stripe_subscription_id, stripe_price_id, current_period_end, cancel_at_period_end, updated_at, created_at",
    )
    .eq("user_id", userId)
    .maybeSingle();

  if (data) {
    return data as Membership;
  }

  const { data: created, error } = await admin
    .from("memberships")
    .insert({
      user_id: userId,
      plan: "free",
      status: "inactive",
    })
    .select(
      "id, user_id, plan, status, stripe_customer_id, stripe_subscription_id, stripe_price_id, current_period_end, cancel_at_period_end, updated_at, created_at",
    )
    .single();

  if (error || !created) {
    throw new Error(error?.message ?? "No se pudo crear membresía");
  }

  void email;
  return created as Membership;
}

async function ensureStripeCustomer(userId: string, email: string) {
  const membership = await ensureMembershipRow(userId, email);
  if (membership.stripe_customer_id) {
    return { membership, customerId: membership.stripe_customer_id };
  }

  const stripe = getStripe();
  const customer = await stripe.customers.create({
    email,
    metadata: { supabase_user_id: userId },
  });

  const admin = createServiceClient();
  const { data, error } = await admin
    .from("memberships")
    .update({
      stripe_customer_id: customer.id,
      updated_at: new Date().toISOString(),
    })
    .eq("user_id", userId)
    .select(
      "id, user_id, plan, status, stripe_customer_id, stripe_subscription_id, stripe_price_id, current_period_end, cancel_at_period_end, updated_at, created_at",
    )
    .single();

  if (error || !data) {
    throw new Error(error?.message ?? "No se pudo guardar el customer de Stripe");
  }

  return { membership: data as Membership, customerId: customer.id };
}

export async function getMembership(): Promise<Membership | null> {
  try {
    const { user } = await requireUser();
    return await ensureMembershipRow(user.id, user.email);
  } catch {
    return null;
  }
}

export async function listPayments(): Promise<Payment[]> {
  try {
    const { supabase } = await requireUser();
    const { data, error } = await supabase
      .from("payments")
      .select(
        "id, user_id, membership_id, quote_id, amount, currency, status, stripe_checkout_session_id, stripe_payment_intent_id, stripe_invoice_id, description, metadata, created_at",
      )
      .order("created_at", { ascending: false })
      .limit(50);

    if (error) {
      throw new Error(error.message);
    }

    return (data ?? []) as Payment[];
  } catch {
    return [];
  }
}

export async function createCheckoutSessionAction(
  planId: Exclude<MembershipPlan, "free">,
): Promise<BillingActionResult> {
  if (!isStripeConfigured()) {
    return {
      error:
        "Stripe no está configurado. Agrega STRIPE_SECRET_KEY y STRIPE_PRICE_* en .env.local.",
    };
  }

  try {
    const { user } = await requireUser();
    if (!user.email) {
      return { error: "Tu cuenta no tiene email" };
    }

    const priceId = getStripePriceId(planId);
    if (!priceId) {
      return {
        error: `Falta el Price ID de Stripe para el plan ${planId} en .env.local.`,
      };
    }

    const { customerId } = await ensureStripeCustomer(user.id, user.email);
    const stripe = getStripe();
    const siteUrl = getSiteUrl();

    const session = await stripe.checkout.sessions.create({
      mode: "subscription",
      customer: customerId,
      line_items: [{ price: priceId, quantity: 1 }],
      success_url: `${siteUrl}/dashboard/billing?checkout=success`,
      cancel_url: `${siteUrl}/dashboard/billing?checkout=cancel`,
      metadata: {
        supabase_user_id: user.id,
        plan_id: planId,
      },
      subscription_data: {
        metadata: {
          supabase_user_id: user.id,
          plan_id: planId,
        },
      },
      allow_promotion_codes: true,
    });

    if (!session.url) {
      return { error: "Stripe no devolvió URL de checkout" };
    }

    redirect(session.url);
  } catch (error) {
    if (
      error &&
      typeof error === "object" &&
      "digest" in error &&
      typeof (error as { digest?: string }).digest === "string" &&
      (error as { digest: string }).digest.startsWith("NEXT_REDIRECT")
    ) {
      throw error;
    }

    return {
      error: error instanceof Error ? error.message : "No se pudo iniciar checkout",
    };
  }
}

export async function createBillingPortalSessionAction(): Promise<BillingActionResult> {
  if (!process.env.STRIPE_SECRET_KEY) {
    return { error: "Stripe no está configurado." };
  }

  try {
    const { user } = await requireUser();
    if (!user.email) {
      return { error: "Tu cuenta no tiene email" };
    }

    const { customerId, membership } = await ensureStripeCustomer(
      user.id,
      user.email,
    );

    if (!membership.stripe_customer_id && !customerId) {
      return { error: "Aún no tienes un customer de Stripe." };
    }

    const stripe = getStripe();
    const session = await stripe.billingPortal.sessions.create({
      customer: customerId,
      return_url: `${getSiteUrl()}/dashboard/billing`,
    });

    redirect(session.url);
  } catch (error) {
    if (
      error &&
      typeof error === "object" &&
      "digest" in error &&
      typeof (error as { digest?: string }).digest === "string" &&
      (error as { digest: string }).digest.startsWith("NEXT_REDIRECT")
    ) {
      throw error;
    }

    return {
      error:
        error instanceof Error
          ? error.message
          : "No se pudo abrir el portal de facturación",
    };
  }
}

export async function createQuoteCheckoutAction(
  quoteId: string,
): Promise<BillingActionResult> {
  if (!process.env.STRIPE_SECRET_KEY) {
    return { error: "Stripe no está configurado." };
  }

  try {
    const { user, supabase } = await requireUser();
    if (!user.email) {
      return { error: "Tu cuenta no tiene email" };
    }

    const { data: quote, error } = await supabase
      .from("quotes")
      .select("id, owner_id, client_name, total, status")
      .eq("id", quoteId)
      .single();

    if (error || !quote) {
      return { error: error?.message ?? "Cotización no encontrada" };
    }

    if (quote.owner_id !== user.id) {
      return { error: "No puedes pagar esta cotización" };
    }

    const amount = Math.round(Number(quote.total) * 100);
    if (!Number.isFinite(amount) || amount < 1000) {
      return { error: "El total de la cotización debe ser al menos $10.00" };
    }

    const { customerId } = await ensureStripeCustomer(user.id, user.email);
    const stripe = getStripe();
    const siteUrl = getSiteUrl();

    const session = await stripe.checkout.sessions.create({
      mode: "payment",
      customer: customerId,
      line_items: [
        {
          quantity: 1,
          price_data: {
            currency: "mxn",
            unit_amount: amount,
            product_data: {
              name: `Cotización ${quote.client_name}`,
              description: `Pago de cotización ${quote.id}`,
            },
          },
        },
      ],
      success_url: `${siteUrl}/dashboard/quotes?payment=success`,
      cancel_url: `${siteUrl}/dashboard/quotes?payment=cancel`,
      metadata: {
        supabase_user_id: user.id,
        quote_id: quote.id,
        type: "quote_payment",
      },
    });

    if (!session.url) {
      return { error: "Stripe no devolvió URL de checkout" };
    }

    redirect(session.url);
  } catch (error) {
    if (
      error &&
      typeof error === "object" &&
      "digest" in error &&
      typeof (error as { digest?: string }).digest === "string" &&
      (error as { digest: string }).digest.startsWith("NEXT_REDIRECT")
    ) {
      throw error;
    }

    return {
      error:
        error instanceof Error
          ? error.message
          : "No se pudo iniciar el pago de cotización",
    };
  }
}
