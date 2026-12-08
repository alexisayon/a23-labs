import { NextResponse } from "next/server";
import type Stripe from "stripe";

import { getStripe } from "@/features/billing/lib/stripe";
import {
  markMembershipCanceled,
  recordPayment,
  upsertMembershipFromSubscription,
} from "@/features/billing/lib/sync";
import { createServiceClient } from "@/lib/supabase/admin";

export const runtime = "nodejs";

async function resolveUserIdFromCustomer(customerId: string) {
  const supabase = createServiceClient();
  const { data } = await supabase
    .from("memberships")
    .select("user_id")
    .eq("stripe_customer_id", customerId)
    .maybeSingle();

  return data?.user_id ?? null;
}

async function handleCheckoutCompleted(session: Stripe.Checkout.Session) {
  const userId =
    session.metadata?.supabase_user_id ??
    (typeof session.customer === "string"
      ? await resolveUserIdFromCustomer(session.customer)
      : null);

  if (!userId) {
    throw new Error("checkout.session.completed without supabase_user_id");
  }

  const amountTotal = (session.amount_total ?? 0) / 100;
  const currency = session.currency ?? "mxn";

  await recordPayment({
    userId,
    amount: amountTotal,
    currency,
    status: session.payment_status === "paid" ? "succeeded" : "pending",
    description:
      session.metadata?.type === "quote_payment"
        ? "Pago de cotización"
        : "Checkout de suscripción",
    checkoutSessionId: session.id,
    paymentIntentId:
      typeof session.payment_intent === "string"
        ? session.payment_intent
        : undefined,
    quoteId: session.metadata?.quote_id,
    metadata: session.metadata ?? {},
  });

  if (session.mode === "subscription" && session.subscription) {
    const stripe = getStripe();
    const subscription = await stripe.subscriptions.retrieve(
      typeof session.subscription === "string"
        ? session.subscription
        : session.subscription.id,
    );
    const customerId =
      typeof session.customer === "string"
        ? session.customer
        : session.customer?.id;

    if (!customerId) {
      throw new Error("Missing customer on subscription checkout");
    }

    await upsertMembershipFromSubscription({
      userId,
      customerId,
      subscription,
    });
  }

  if (session.metadata?.type === "quote_payment" && session.metadata.quote_id) {
    const supabase = createServiceClient();
    await supabase
      .from("quotes")
      .update({ status: "accepted" })
      .eq("id", session.metadata.quote_id);
  }
}

function getCustomerId(
  customer: string | Stripe.Customer | Stripe.DeletedCustomer | null | undefined,
) {
  if (!customer) return null;
  return typeof customer === "string" ? customer : customer.id;
}

async function handleSubscriptionUpdated(subscription: Stripe.Subscription) {
  const customerId = getCustomerId(subscription.customer);

  if (!customerId) {
    throw new Error("subscription event without customer");
  }

  const userId =
    subscription.metadata?.supabase_user_id ??
    (await resolveUserIdFromCustomer(customerId));

  if (!userId) {
    throw new Error("subscription event without supabase_user_id");
  }

  if (subscription.status === "canceled") {
    await markMembershipCanceled({
      userId,
      subscriptionId: subscription.id,
      customerId,
    });
    return;
  }

  await upsertMembershipFromSubscription({
    userId,
    customerId,
    subscription,
  });
}

async function handleInvoicePaid(invoice: Stripe.Invoice) {
  const customerId = getCustomerId(invoice.customer);

  if (!customerId) return;

  const userId = await resolveUserIdFromCustomer(customerId);
  if (!userId) return;

  await recordPayment({
    userId,
    amount: (invoice.amount_paid ?? 0) / 100,
    currency: invoice.currency ?? "mxn",
    status: "succeeded",
    description: invoice.description ?? "Pago de factura Stripe",
    invoiceId: invoice.id,
    metadata: {
      billing_reason: invoice.billing_reason,
    },
  });
}

async function handleInvoicePaymentFailed(invoice: Stripe.Invoice) {
  const customerId = getCustomerId(invoice.customer);

  if (!customerId) return;

  const userId = await resolveUserIdFromCustomer(customerId);
  if (!userId) return;

  await recordPayment({
    userId,
    amount: (invoice.amount_due ?? 0) / 100,
    currency: invoice.currency ?? "mxn",
    status: "failed",
    description: "Pago de factura fallido",
    invoiceId: invoice.id,
  });
}

export async function POST(request: Request) {
  const signature = request.headers.get("stripe-signature");
  const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET;

  if (!signature || !webhookSecret) {
    return NextResponse.json(
      { error: "Missing Stripe webhook signature or secret" },
      { status: 400 },
    );
  }

  const body = await request.text();
  const stripe = getStripe();

  let event: Stripe.Event;
  try {
    event = stripe.webhooks.constructEvent(body, signature, webhookSecret);
  } catch (error) {
    return NextResponse.json(
      {
        error:
          error instanceof Error ? error.message : "Invalid webhook signature",
      },
      { status: 400 },
    );
  }

  try {
    switch (event.type) {
      case "checkout.session.completed":
        await handleCheckoutCompleted(
          event.data.object as Stripe.Checkout.Session,
        );
        break;
      case "customer.subscription.created":
      case "customer.subscription.updated":
        await handleSubscriptionUpdated(
          event.data.object as Stripe.Subscription,
        );
        break;
      case "customer.subscription.deleted": {
        const subscription = event.data.object as Stripe.Subscription;
        await markMembershipCanceled({
          subscriptionId: subscription.id,
          customerId: getCustomerId(subscription.customer),
          userId: subscription.metadata?.supabase_user_id,
        });
        break;
      }      case "invoice.paid":
        await handleInvoicePaid(event.data.object as Stripe.Invoice);
        break;
      case "invoice.payment_failed":
        await handleInvoicePaymentFailed(event.data.object as Stripe.Invoice);
        break;
      default:
        break;
    }
  } catch (error) {
    return NextResponse.json(
      {
        error: error instanceof Error ? error.message : "Webhook handler failed",
      },
      { status: 500 },
    );
  }

  return NextResponse.json({ received: true });
}

export async function GET() {
  return NextResponse.json({
    ok: true,
    endpoint: "/api/webhooks/stripe",
    events: [
      "checkout.session.completed",
      "customer.subscription.created",
      "customer.subscription.updated",
      "customer.subscription.deleted",
      "invoice.paid",
      "invoice.payment_failed",
    ],
  });
}
