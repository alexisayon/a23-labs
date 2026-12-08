"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { format } from "date-fns";
import { es } from "date-fns/locale";
import { useMemo, useState, useTransition } from "react";
import { Controller, useForm } from "react-hook-form";
import { toast } from "sonner";

import { createAppointmentAction } from "@/features/appointments/actions/appointments";
import {
  createAppointmentSchema,
  TIME_SLOTS,
  type CreateAppointmentInput,
} from "@/features/appointments/types/schemas";
import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import {
  Field,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import type { Appointment } from "@/types";

export function AppointmentBookingForm({
  existing,
}: {
  existing: Appointment[];
}) {
  const [isPending, startTransition] = useTransition();
  const [selectedDate, setSelectedDate] = useState<Date | undefined>(
    new Date(),
  );

  const bookedTimes = useMemo(() => {
    if (!selectedDate) return new Set<string>();
    const dayKey = format(selectedDate, "yyyy-MM-dd");
    return new Set(
      existing
        .filter((item) => item.starts_at.startsWith(dayKey))
        .map((item) => format(new Date(item.starts_at), "HH:mm")),
    );
  }, [existing, selectedDate]);

  const form = useForm<CreateAppointmentInput>({
    resolver: zodResolver(createAppointmentSchema),
    defaultValues: {
      title: "Consulta",
      description: "",
      client_name: "",
      client_email: "",
      client_phone: "",
      date: format(new Date(), "yyyy-MM-dd"),
      time: "10:00",
      duration_minutes: 60,
      sync_google: true,
    },
  });

  function onSubmit(values: CreateAppointmentInput) {
    startTransition(async () => {
      const result = await createAppointmentAction(values);
      if (result.error) {
        toast.error(result.error);
        return;
      }
      if (result.warning) {
        toast.warning(result.warning);
      } else {
        toast.success("Cita agendada");
      }
      form.reset({
        ...form.getValues(),
        client_name: "",
        client_email: "",
        client_phone: "",
        description: "",
      });
    });
  }

  return (
    <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6" noValidate>
      <div className="grid gap-6 lg:grid-cols-[auto_1fr]">
        <Calendar
          mode="single"
          selected={selectedDate}
          onSelect={(date) => {
            setSelectedDate(date);
            if (date) {
              form.setValue("date", format(date, "yyyy-MM-dd"), {
                shouldValidate: true,
              });
            }
          }}
          disabled={{ before: new Date(new Date().setHours(0, 0, 0, 0)) }}
          className="rounded-lg border"
        />

        <FieldGroup>
          <Controller
            name="time"
            control={form.control}
            render={({ field, fieldState }) => (
              <Field data-invalid={fieldState.invalid}>
                <FieldLabel>Horario</FieldLabel>
                <div className="grid grid-cols-3 gap-2 sm:grid-cols-4">
                  {TIME_SLOTS.map((slot) => {
                    const taken = bookedTimes.has(slot);
                    const active = field.value === slot;
                    return (
                      <Button
                        key={slot}
                        type="button"
                        size="sm"
                        variant={active ? "default" : "outline"}
                        disabled={taken}
                        onClick={() => field.onChange(slot)}
                      >
                        {slot}
                      </Button>
                    );
                  })}
                </div>
                {fieldState.invalid && (
                  <FieldError errors={[fieldState.error]} />
                )}
              </Field>
            )}
          />

          <Controller
            name="duration_minutes"
            control={form.control}
            render={({ field, fieldState }) => (
              <Field data-invalid={fieldState.invalid}>
                <FieldLabel>Duración</FieldLabel>
                <Select
                  value={String(field.value)}
                  onValueChange={(value) => field.onChange(Number(value))}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Duración" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="30">30 min</SelectItem>
                    <SelectItem value="60">60 min</SelectItem>
                    <SelectItem value="90">90 min</SelectItem>
                    <SelectItem value="120">120 min</SelectItem>
                  </SelectContent>
                </Select>
                {fieldState.invalid && (
                  <FieldError errors={[fieldState.error]} />
                )}
              </Field>
            )}
          />
        </FieldGroup>
      </div>

      <FieldGroup>
        <Controller
          name="title"
          control={form.control}
          render={({ field, fieldState }) => (
            <Field data-invalid={fieldState.invalid}>
              <FieldLabel htmlFor={field.name}>Título</FieldLabel>
              <Input {...field} id={field.name} />
              {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
            </Field>
          )}
        />

        <Controller
          name="client_name"
          control={form.control}
          render={({ field, fieldState }) => (
            <Field data-invalid={fieldState.invalid}>
              <FieldLabel htmlFor={field.name}>Cliente</FieldLabel>
              <Input {...field} id={field.name} placeholder="Nombre del cliente" />
              {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
            </Field>
          )}
        />

        <div className="grid gap-4 sm:grid-cols-2">
          <Controller
            name="client_email"
            control={form.control}
            render={({ field, fieldState }) => (
              <Field data-invalid={fieldState.invalid}>
                <FieldLabel htmlFor={field.name}>Correo</FieldLabel>
                <Input {...field} id={field.name} type="email" />
                {fieldState.invalid && (
                  <FieldError errors={[fieldState.error]} />
                )}
              </Field>
            )}
          />
          <Controller
            name="client_phone"
            control={form.control}
            render={({ field, fieldState }) => (
              <Field data-invalid={fieldState.invalid}>
                <FieldLabel htmlFor={field.name}>Teléfono</FieldLabel>
                <Input {...field} id={field.name} />
                {fieldState.invalid && (
                  <FieldError errors={[fieldState.error]} />
                )}
              </Field>
            )}
          />
        </div>

        <Controller
          name="description"
          control={form.control}
          render={({ field, fieldState }) => (
            <Field data-invalid={fieldState.invalid}>
              <FieldLabel htmlFor={field.name}>Notas</FieldLabel>
              <Textarea {...field} id={field.name} rows={3} />
              {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
            </Field>
          )}
        />
      </FieldGroup>

      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="text-sm text-muted-foreground">
          {selectedDate
            ? `Fecha: ${format(selectedDate, "EEEE d MMMM yyyy", { locale: es })}`
            : "Selecciona una fecha"}
        </p>
        <Button type="submit" disabled={isPending}>
          {isPending ? "Agendando…" : "Agendar cita"}
        </Button>
      </div>
    </form>
  );
}
