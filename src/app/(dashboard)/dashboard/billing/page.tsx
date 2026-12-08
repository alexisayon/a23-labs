import {
  getMembership,
  listPayments,
} from "@/features/billing/actions/billing";
import { MembershipStatusCard } from "@/features/billing/components/membership-status-card";
import { PaymentsTable } from "@/features/billing/components/payments-table";
import { PlanCards } from "@/features/billing/components/plan-cards";
import { isStripeConfigured } from "@/features/billing/lib/stripe";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

export default async function BillingPage({
  searchParams,
}: {
  searchParams: Promise<{ checkout?: string }>;
}) {
  const params = await searchParams;
  const [membership, payments] = await Promise.all([
    getMembership(),
    listPayments(),
  ]);
  const stripeReady = isStripeConfigured();

  return (
    <div className="mx-auto max-w-6xl space-y-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">Billing</h1>
        <p className="text-muted-foreground">
          Suscripciones Stripe y estado de membresía sincronizado por webhooks.
        </p>
      </div>

      {!stripeReady ? (
        <Alert>
          <AlertTitle>Stripe pendiente de configurar</AlertTitle>
          <AlertDescription>
            Agrega <code>STRIPE_SECRET_KEY</code>,{" "}
            <code>STRIPE_WEBHOOK_SECRET</code> y al menos un{" "}
            <code>STRIPE_PRICE_*</code> en <code>.env.local</code>. El webhook
            vive en <code>/api/webhooks/stripe</code>.
          </AlertDescription>
        </Alert>
      ) : null}

      {params.checkout === "success" ? (
        <Alert>
          <AlertTitle>Checkout completado</AlertTitle>
          <AlertDescription>
            Si el webhook ya procesó el evento, tu membresía se actualizará en
            segundos.
          </AlertDescription>
        </Alert>
      ) : null}

      {params.checkout === "cancel" ? (
        <Alert>
          <AlertTitle>Checkout cancelado</AlertTitle>
          <AlertDescription>
            No se realizó ningún cargo. Puedes intentar de nuevo cuando quieras.
          </AlertDescription>
        </Alert>
      ) : null}

      <MembershipStatusCard membership={membership} />
      <PlanCards membership={membership} stripeReady={stripeReady} />

      <Card>
        <CardHeader>
          <CardTitle>Historial de pagos</CardTitle>
          <CardDescription>
            Registros creados por Checkout e invoices de Stripe.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <PaymentsTable payments={payments} />
        </CardContent>
      </Card>
    </div>
  );
}
