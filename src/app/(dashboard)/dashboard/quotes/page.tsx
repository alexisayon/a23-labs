import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { QuoteWizard } from "@/features/quotes/components/quote-wizard";
import { QuotesList } from "@/features/quotes/components/quotes-list";
import { listQuotes } from "@/features/quotes/actions/quotes";
import type { Quote } from "@/types";

export default async function QuotesPage() {
  let quotes: Quote[] = [];
  let error: string | null = null;

  try {
    quotes = await listQuotes();
  } catch (err) {
    error =
      err instanceof Error
        ? err.message
        : "No se pudieron cargar las cotizaciones";
  }

  return (
    <div className="mx-auto max-w-6xl space-y-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">Cotizadores</h1>
        <p className="text-muted-foreground">
          Wizard paso a paso con cálculo de presupuesto en tiempo real.
        </p>
      </div>

      {error ? (
        <p className="text-sm text-destructive">
          {error}. Ejecuta{" "}
          <code>supabase/migrations/002_phase4_modules.sql</code>.
        </p>
      ) : (
        <>
          <QuoteWizard />
          <Card>
            <CardHeader>
              <CardTitle>Cotizaciones guardadas</CardTitle>
              <CardDescription>Historial reciente</CardDescription>
            </CardHeader>
            <CardContent>
              <QuotesList quotes={quotes} />
            </CardContent>
          </Card>
        </>
      )}
    </div>
  );
}
