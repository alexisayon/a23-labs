import { format } from "date-fns";
import { es } from "date-fns/locale";

import { Badge } from "@/components/ui/badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import type { Appointment } from "@/types";

export function AppointmentsList({
  appointments,
}: {
  appointments: Appointment[];
}) {
  if (appointments.length === 0) {
    return (
      <p className="rounded-lg border border-dashed p-6 text-center text-sm text-muted-foreground">
        No hay citas programadas.
      </p>
    );
  }

  return (
    <div className="rounded-lg border">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Fecha</TableHead>
            <TableHead>Cliente</TableHead>
            <TableHead>Título</TableHead>
            <TableHead>Estado</TableHead>
            <TableHead>Google</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {appointments.map((appointment) => (
            <TableRow key={appointment.id}>
              <TableCell className="whitespace-nowrap">
                {format(new Date(appointment.starts_at), "dd MMM HH:mm", {
                  locale: es,
                })}
              </TableCell>
              <TableCell>{appointment.client_name}</TableCell>
              <TableCell>{appointment.title}</TableCell>
              <TableCell>
                <Badge variant="secondary">{appointment.status}</Badge>
              </TableCell>
              <TableCell className="text-muted-foreground">
                {appointment.google_event_id ? "Sincronizado" : "Local"}
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
