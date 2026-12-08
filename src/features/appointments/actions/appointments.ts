"use server";

import { revalidatePath } from "next/cache";

import { createGoogleCalendarEvent } from "@/features/appointments/lib/google-calendar";
import {
  createAppointmentSchema,
  type CreateAppointmentInput,
} from "@/features/appointments/types/schemas";
import { createClient } from "@/lib/supabase/server";
import type { Appointment } from "@/types";

export type AppointmentActionResult = {
  error: string | null;
  warning?: string;
  appointment?: Appointment;
};

export async function listAppointments(): Promise<Appointment[]> {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("appointments")
    .select(
      "id, owner_id, title, description, client_name, client_email, client_phone, starts_at, ends_at, status, google_event_id, created_at",
    )
    .order("starts_at", { ascending: true })
    .limit(100);

  if (error) {
    throw new Error(error.message);
  }

  return (data ?? []) as Appointment[];
}

export async function createAppointmentAction(
  input: CreateAppointmentInput,
): Promise<AppointmentActionResult> {
  const parsed = createAppointmentSchema.safeParse(input);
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

  const { date, time, duration_minutes, sync_google, ...rest } = parsed.data;
  const startsAt = new Date(`${date}T${time}:00`);
  if (Number.isNaN(startsAt.getTime())) {
    return { error: "Fecha u hora inválida" };
  }

  const endsAt = new Date(startsAt.getTime() + duration_minutes * 60_000);

  const { data, error } = await supabase
    .from("appointments")
    .insert({
      owner_id: user.id,
      title: rest.title,
      description: rest.description || null,
      client_name: rest.client_name,
      client_email: rest.client_email || null,
      client_phone: rest.client_phone || null,
      starts_at: startsAt.toISOString(),
      ends_at: endsAt.toISOString(),
      status: "scheduled",
    })
    .select(
      "id, owner_id, title, description, client_name, client_email, client_phone, starts_at, ends_at, status, google_event_id, created_at",
    )
    .single();

  if (error || !data) {
    return { error: error?.message ?? "No se pudo crear la cita" };
  }

  let warning: string | undefined;
  let appointment = data as Appointment;

  if (sync_google) {
    try {
      const google = await createGoogleCalendarEvent({
        title: appointment.title,
        description:
          appointment.description ??
          `Cita con ${appointment.client_name}`,
        startsAt: appointment.starts_at,
        endsAt: appointment.ends_at,
        attendeeEmail: appointment.client_email ?? undefined,
      });

      if (google.synced && google.eventId) {
        const { data: updated } = await supabase
          .from("appointments")
          .update({ google_event_id: google.eventId })
          .eq("id", appointment.id)
          .select(
            "id, owner_id, title, description, client_name, client_email, client_phone, starts_at, ends_at, status, google_event_id, created_at",
          )
          .single();

        if (updated) {
          appointment = updated as Appointment;
        }
      } else {
        warning =
          "Cita guardada. Configura Google Calendar en .env.local para sincronizar.";
      }
    } catch (googleError) {
      warning =
        googleError instanceof Error
          ? `Cita guardada, pero Google Calendar falló: ${googleError.message}`
          : "Cita guardada, pero Google Calendar falló.";
    }
  }

  revalidatePath("/dashboard/appointments");
  revalidatePath("/dashboard");

  return { error: null, warning, appointment };
}
