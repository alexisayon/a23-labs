"use server";

import { revalidatePath } from "next/cache";

import {
  calculateQuoteTotals,
  quoteWizardSchema,
  type QuoteWizardInput,
} from "@/features/quotes/types/schemas";
import { createClient } from "@/lib/supabase/server";
import type { Quote } from "@/types";

export type QuoteActionResult = {
  error: string | null;
  quote?: Quote;
};

export async function listQuotes(): Promise<Quote[]> {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("quotes")
    .select(
      "id, owner_id, client_name, client_email, service_type, package_tier, hours, hourly_rate, addons, subtotal, tax_rate, tax_amount, total, notes, status, created_at",
    )
    .order("created_at", { ascending: false })
    .limit(50);

  if (error) {
    throw new Error(error.message);
  }

  return (data ?? []) as Quote[];
}

export async function createQuoteAction(
  input: QuoteWizardInput,
): Promise<QuoteActionResult> {
  const parsed = quoteWizardSchema.safeParse(input);
  if (!parsed.success) {
    return { error: parsed.error.issues[0]?.message ?? "Datos inválidos" };
  }

  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return { error: "No autenticado" };
  }

  const totals = calculateQuoteTotals(parsed.data);

  const { data, error } = await supabase
    .from("quotes")
    .insert({
      owner_id: user.id,
      client_name: parsed.data.client_name,
      client_email: parsed.data.client_email || null,
      service_type: parsed.data.service_type,
      package_tier: parsed.data.package_tier,
      hours: parsed.data.hours,
      hourly_rate: totals.hourlyRate,
      addons: totals.addons,
      subtotal: totals.subtotal,
      tax_rate: parsed.data.tax_rate,
      tax_amount: totals.taxAmount,
      total: totals.total,
      notes: parsed.data.notes || null,
      status: "draft",
    })
    .select(
      "id, owner_id, client_name, client_email, service_type, package_tier, hours, hourly_rate, addons, subtotal, tax_rate, tax_amount, total, notes, status, created_at",
    )
    .single();

  if (error || !data) {
    return { error: error?.message ?? "No se pudo guardar la cotización" };
  }

  revalidatePath("/dashboard/quotes");
  revalidatePath("/dashboard");

  return { error: null, quote: data as Quote };
}
