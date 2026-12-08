import { format } from "date-fns";
import { es } from "date-fns/locale";

import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import type { Membership } from "@/types";

const statusLabel: Record<Membership["status"], string> = {
  inactive: "Inactiva",
  trialing: "Prueba",
  active: "Activa",
  past_due: "Pago atrasado",
  canceled: "Cancelada",
  unpaid: "Impaga",
};

export function MembershipStatusCard({
  membership,
}: {
  membership: Membership | null;
}) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Membresía</CardTitle>
        <CardDescription>
          Estado sincronizado automáticamente desde Stripe webhooks.
        </CardDescription>
      </CardHeader>
      <CardContent className="grid gap-3 text-sm sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <p className="text-muted-foreground">Plan</p>
          <p className="font-medium capitalize">{membership?.plan ?? "free"}</p>
        </div>
        <div>
          <p className="text-muted-foreground">Estado</p>
          <Badge variant="secondary" className="mt-1">
            {membership ? statusLabel[membership.status] : "Inactiva"}
          </Badge>
        </div>
        <div>
          <p className="text-muted-foreground">Renovación</p>
          <p className="font-medium">
            {membership?.current_period_end
              ? format(new Date(membership.current_period_end), "dd MMM yyyy", {
                  locale: es,
                })
              : "—"}
          </p>
        </div>
        <div>
          <p className="text-muted-foreground">Cancelación programada</p>
          <p className="font-medium">
            {membership?.cancel_at_period_end ? "Sí" : "No"}
          </p>
        </div>
      </CardContent>
    </Card>
  );
}
