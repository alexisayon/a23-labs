"use client";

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
import type { WhatsAppMessage } from "@/types";

export function WhatsAppMessagesTable({
  messages,
}: {
  messages: WhatsAppMessage[];
}) {
  if (messages.length === 0) {
    return (
      <p className="rounded-lg border border-dashed p-8 text-center text-sm text-muted-foreground">
        Aún no hay mensajes. Conecta N8N / Make / Evolution al webhook{" "}
        <code className="text-foreground">/api/webhooks/whatsapp</code>.
      </p>
    );
  }

  return (
    <div className="rounded-lg border">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Fecha</TableHead>
            <TableHead>Dirección</TableHead>
            <TableHead>Contacto</TableHead>
            <TableHead>Mensaje</TableHead>
            <TableHead>Provider</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {messages.map((message) => (
            <TableRow key={message.id}>
              <TableCell className="whitespace-nowrap text-muted-foreground">
                {format(new Date(message.created_at), "dd MMM yyyy HH:mm", {
                  locale: es,
                })}
              </TableCell>
              <TableCell>
                <Badge
                  variant={
                    message.direction === "inbound" ? "secondary" : "default"
                  }
                >
                  {message.direction === "inbound" ? "Recibido" : "Enviado"}
                </Badge>
              </TableCell>
              <TableCell>
                <div className="space-y-0.5">
                  <p className="font-medium">
                    {message.contact_name ?? "Sin nombre"}
                  </p>
                  <p className="text-xs text-muted-foreground">{message.phone}</p>
                </div>
              </TableCell>
              <TableCell className="max-w-md truncate">{message.body}</TableCell>
              <TableCell className="text-muted-foreground">
                {message.provider}
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
