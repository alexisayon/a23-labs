import { z } from "zod";

export const quoteAddonOptions = [
  { id: "branding", label: "Branding pack", price: 2500 },
  { id: "automation", label: "Automatización N8N", price: 4500 },
  { id: "support", label: "Soporte 30 días", price: 1800 },
  { id: "training", label: "Capacitación equipo", price: 2200 },
] as const;

export const serviceRates: Record<string, Record<string, number>> = {
  whatsapp: { starter: 650, growth: 850, scale: 1100 },
  appointments: { starter: 550, growth: 750, scale: 950 },
  quotes: { starter: 500, growth: 700, scale: 900 },
  full_suite: { starter: 900, growth: 1200, scale: 1500 },
};

export const quoteWizardSchema = z.object({
  client_name: z.string().min(2, "Nombre requerido"),
  client_email: z
    .string()
    .email("Correo inválido")
    .optional()
    .or(z.literal("")),
  service_type: z.enum(["whatsapp", "appointments", "quotes", "full_suite"]),
  package_tier: z.enum(["starter", "growth", "scale"]),
  hours: z.coerce.number().min(1).max(500),
  addon_ids: z.array(z.string()),
  tax_rate: z.coerce.number().min(0).max(100),
  notes: z.string().optional(),
});

export type QuoteWizardInput = z.infer<typeof quoteWizardSchema>;

export function calculateQuoteTotals(input: {
  service_type: string;
  package_tier: string;
  hours: number;
  addon_ids: string[];
  tax_rate: number;
}) {
  const hourlyRate =
    serviceRates[input.service_type]?.[input.package_tier] ?? 0;
  const addons = quoteAddonOptions.filter((addon) =>
    input.addon_ids.includes(addon.id),
  );
  const addonsTotal = addons.reduce((sum, addon) => sum + addon.price, 0);
  const subtotal = Number((input.hours * hourlyRate + addonsTotal).toFixed(2));
  const taxAmount = Number(((subtotal * input.tax_rate) / 100).toFixed(2));
  const total = Number((subtotal + taxAmount).toFixed(2));

  return {
    hourlyRate,
    addons: addons.map((addon) => ({
      id: addon.id,
      label: addon.label,
      price: addon.price,
    })),
    subtotal,
    taxAmount,
    total,
  };
}
