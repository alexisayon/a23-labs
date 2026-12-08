import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { WhatsAppMessagesTable } from "@/features/whatsapp/components/messages-table";
import { listWhatsAppMessages } from "@/features/whatsapp/actions/messages";
import type { WhatsAppMessage } from "@/types";

export default async function WhatsAppPage() {
  let messages: WhatsAppMessage[] = [];
  let error: string | null = null;

  try {
    messages = await listWhatsAppMessages();
  } catch (err) {
    error = err instanceof Error ? err.message : "No se pudieron cargar mensajes";
  }

  return (
    <div className="mx-auto max-w-6xl space-y-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">WhatsApp</h1>
        <p className="text-muted-foreground">
          Logs de mensajes recibidos y enviados vía webhook.
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Webhook</CardTitle>
          <CardDescription>
            Conecta N8N / Make / Evolution API a{" "}
            <code className="text-foreground">POST /api/webhooks/whatsapp</code>
            {". "}
            Header opcional: <code className="text-foreground">x-webhook-secret</code>.
          </CardDescription>
        </CardHeader>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Mensajes recientes</CardTitle>
          <CardDescription>Últimos 100 registros visibles para tu rol.</CardDescription>
        </CardHeader>
        <CardContent>
          {error ? (
            <p className="text-sm text-destructive">
              {error}. Ejecuta la migración{" "}
              <code>supabase/migrations/002_phase4_modules.sql</code>.
            </p>
          ) : (
            <WhatsAppMessagesTable messages={messages} />
          )}
        </CardContent>
      </Card>
    </div>
  );
}
