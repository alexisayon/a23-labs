import { format } from "date-fns";
import { es } from "date-fns/locale";

import { PayQuoteButton } from "@/features/billing/components/pay-quote-button";
import { Badge } from "@/components/ui/badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import type { Quote } from "@/types";

const currency = new Intl.NumberFormat("es-MX", {
  style: "currency",
  currency: "MXN",
});

export function QuotesList({ quotes }: { quotes: Quote[] }) {
  if (quotes.length === 0) {
    return (
      <p className="rounded-lg border border-dashed p-6 text-center text-sm text-muted-foreground">
        Aún no hay cotizaciones guardadas.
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
            <TableHead>Servicio</TableHead>
            <TableHead>Total</TableHead>
            <TableHead>Estado</TableHead>
            <TableHead className="text-right">Pago</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {quotes.map((quote) => (
            <TableRow key={quote.id}>
              <TableCell>
                {format(new Date(quote.created_at), "dd MMM yyyy", {
                  locale: es,
                })}
              </TableCell>
              <TableCell>{quote.client_name}</TableCell>
              <TableCell>
                {quote.service_type} / {quote.package_tier}
              </TableCell>
              <TableCell>{currency.format(Number(quote.total))}</TableCell>
              <TableCell>
                <Badge variant="secondary">{quote.status}</Badge>
              </TableCell>
              <TableCell className="text-right">
                <PayQuoteButton
                  quoteId={quote.id}
                  disabled={quote.status === "accepted"}
                />
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
