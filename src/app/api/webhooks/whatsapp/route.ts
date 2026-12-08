import { NextResponse } from "next/server";

import { whatsappWebhookSchema } from "@/features/whatsapp/types/schemas";
import { createServiceClient } from "@/lib/supabase/admin";

function isAuthorized(request: Request) {
  const expected = process.env.WHATSAPP_WEBHOOK_SECRET;
  if (!expected) {
    return true;
  }

  const header =
    request.headers.get("x-webhook-secret") ??
    request.headers.get("authorization")?.replace(/^Bearer\s+/i, "");

  return header === expected;
}

export async function POST(request: Request) {
  if (!isAuthorized(request)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  let json: unknown;
  try {
    json = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON body" }, { status: 400 });
  }

  // Support Evolution / Make / N8N nested payloads
  const raw =
    typeof json === "object" &&
    json !== null &&
    "data" in json &&
    typeof (json as { data: unknown }).data === "object"
      ? {
          ...(json as { data: Record<string, unknown> }).data,
          provider:
            (json as { provider?: string }).provider ??
            (json as { data: { provider?: string } }).data.provider ??
            "evolution",
        }
      : json;

  const parsed = whatsappWebhookSchema.safeParse({
    direction:
      (raw as { direction?: string }).direction ??
      ((raw as { fromMe?: boolean }).fromMe ? "outbound" : "inbound"),
    phone:
      (raw as { phone?: string }).phone ??
      (raw as { from?: string }).from ??
      (raw as { number?: string }).number,
    contact_name:
      (raw as { contact_name?: string }).contact_name ??
      (raw as { pushName?: string }).pushName ??
      (raw as { name?: string }).name,
    body:
      (raw as { body?: string }).body ??
      (raw as { text?: string }).text ??
      (raw as { message?: { conversation?: string } }).message?.conversation,
    external_id:
      (raw as { external_id?: string }).external_id ??
      (raw as { id?: string }).id ??
      (raw as { key?: { id?: string } }).key?.id,
    provider: (raw as { provider?: string }).provider ?? "evolution",
    owner_id: (raw as { owner_id?: string }).owner_id,
    metadata: (raw as { metadata?: Record<string, unknown> }).metadata ?? {
      raw,
    },
  });

  if (!parsed.success) {
    return NextResponse.json(
      { error: "Invalid payload", details: parsed.error.flatten() },
      { status: 400 },
    );
  }

  try {
    const supabase = createServiceClient();
    const { data, error } = await supabase
      .from("whatsapp_messages")
      .insert({
        owner_id: parsed.data.owner_id ?? null,
        direction: parsed.data.direction,
        phone: parsed.data.phone,
        contact_name: parsed.data.contact_name ?? null,
        body: parsed.data.body,
        external_id: parsed.data.external_id ?? null,
        provider: parsed.data.provider,
        metadata: parsed.data.metadata,
      })
      .select("id, created_at")
      .single();

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 500 });
    }

    return NextResponse.json({ ok: true, message: data }, { status: 201 });
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Webhook processing failed";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}

export async function GET() {
  return NextResponse.json({
    ok: true,
    endpoint: "/api/webhooks/whatsapp",
    usage:
      "POST JSON from N8N / Make / Evolution. Optional header: x-webhook-secret",
  });
}
