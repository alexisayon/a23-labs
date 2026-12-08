import { z } from "zod";

export const createAppointmentSchema = z.object({
  title: z.string().min(2, "Título requerido"),
  description: z.string().optional(),
  client_name: z.string().min(2, "Nombre del cliente requerido"),
  client_email: z
    .string()
    .email("Correo inválido")
    .optional()
    .or(z.literal("")),
  client_phone: z.string().optional(),
  date: z.string().min(1, "Selecciona una fecha"),
  time: z.string().regex(/^\d{2}:\d{2}$/, "Selecciona una hora"),
  duration_minutes: z.coerce.number().min(15).max(480),
  sync_google: z.boolean(),
});

export type CreateAppointmentInput = z.infer<typeof createAppointmentSchema>;

export const TIME_SLOTS = [
  "09:00",
  "09:30",
  "10:00",
  "10:30",
  "11:00",
  "11:30",
  "12:00",
  "12:30",
  "13:00",
  "14:00",
  "14:30",
  "15:00",
  "15:30",
  "16:00",
  "16:30",
  "17:00",
  "17:30",
  "18:00",
] as const;
