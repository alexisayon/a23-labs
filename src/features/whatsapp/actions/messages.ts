"use server";

import { createClient } from "@/lib/supabase/server";
import type { WhatsAppMessage } from "@/types";

export async function listWhatsAppMessages(): Promise<WhatsAppMessage[]> {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("whatsapp_messages")
    .select(
      "id, owner_id, direction, phone, contact_name, body, external_id, provider, metadata, created_at",
    )
    .order("created_at", { ascending: false })
    .limit(100);

  if (error) {
    throw new Error(error.message);
  }

  return (data ?? []) as WhatsAppMessage[];
}
