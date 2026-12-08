import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { AppointmentBookingForm } from "@/features/appointments/components/appointment-booking-form";
import { AppointmentsList } from "@/features/appointments/components/appointments-list";
import { listAppointments } from "@/features/appointments/actions/appointments";
import type { Appointment } from "@/types";

export default async function AppointmentsPage() {
  let appointments: Appointment[] = [];
  let error: string | null = null;

  try {
    appointments = await listAppointments();
  } catch (err) {
    error =
      err instanceof Error ? err.message : "No se pudieron cargar las citas";
  }

  return (
    <div className="mx-auto max-w-6xl space-y-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">Citas</h1>
        <p className="text-muted-foreground">
          Agenda con calendario interactivo y sync opcional a Google Calendar.
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Nueva cita</CardTitle>
          <CardDescription>
            Selecciona fecha, horario y datos del cliente.
          </CardDescription>
        </CardHeader>
        <CardContent>
          {error ? (
            <p className="text-sm text-destructive">
              {error}. Ejecuta{" "}
              <code>supabase/migrations/002_phase4_modules.sql</code>.
            </p>
          ) : (
            <AppointmentBookingForm existing={appointments} />
          )}
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Próximas citas</CardTitle>
        </CardHeader>
        <CardContent>
          {!error ? <AppointmentsList appointments={appointments} /> : null}
        </CardContent>
      </Card>
    </div>
  );
}
