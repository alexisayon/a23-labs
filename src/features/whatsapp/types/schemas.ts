import { z } from "zod";

export const whatsappWebhookSchema = z.object({
  direction: z.enum(["inbound", "outbound"]).default("inbound"),
  phone: z.string().min(5),
  contact_name: z.string().optional().nullable(),
  body: z.string().min(1),
  external_id: z.string().optional().nullable(),
  provider: z.string().default("evolution"),
  owner_id: z.string().uuid().optional().nullable(),
  metadata: z.record(z.unknown()).optional().default({}),
});

export type WhatsAppWebhookPayload = z.infer<typeof whatsappWebhookSchema>;
