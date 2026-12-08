"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useMemo, useState, useTransition } from "react";
import { Controller, useForm, useWatch } from "react-hook-form";
import { toast } from "sonner";

import { createQuoteAction } from "@/features/quotes/actions/quotes";
import {
  calculateQuoteTotals,
  quoteAddonOptions,
  quoteWizardSchema,
  type QuoteWizardInput,
} from "@/features/quotes/types/schemas";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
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

const currency = new Intl.NumberFormat("es-MX", {
  style: "currency",
  currency: "MXN",
});

const steps = ["Cliente", "Servicio", "Extras", "Resumen"] as const;

export function QuoteWizard() {
  const [step, setStep] = useState(0);
  const [isPending, startTransition] = useTransition();

  const form = useForm<QuoteWizardInput>({
    resolver: zodResolver(quoteWizardSchema),
    defaultValues: {
      client_name: "",
      client_email: "",
      service_type: "whatsapp",
      package_tier: "growth",
      hours: 20,
      addon_ids: [],
      tax_rate: 16,
      notes: "",
    },
    mode: "onChange",
  });

  const values = useWatch({ control: form.control });
  const totals = useMemo(
    () =>
      calculateQuoteTotals({
        service_type: values.service_type ?? "whatsapp",
        package_tier: values.package_tier ?? "growth",
        hours: Number(values.hours ?? 0),
        addon_ids: values.addon_ids ?? [],
        tax_rate: Number(values.tax_rate ?? 16),
      }),
    [values],
  );

  async function validateStep() {
    if (step === 0) {
      return form.trigger(["client_name", "client_email"]);
    }
    if (step === 1) {
      return form.trigger(["service_type", "package_tier", "hours"]);
    }
    if (step === 2) {
      return form.trigger(["addon_ids", "tax_rate", "notes"]);
    }
    return true;
  }

  async function goNext() {
    const ok = await validateStep();
    if (ok) setStep((current) => Math.min(current + 1, steps.length - 1));
  }

  function onSubmit(data: QuoteWizardInput) {
    startTransition(async () => {
      const result = await createQuoteAction(data);
      if (result.error) {
        toast.error(result.error);
        return;
      }
      toast.success("Cotización guardada");
      form.reset();
      setStep(0);
    });
  }

  return (
    <div className="grid gap-6 lg:grid-cols-[1.4fr_0.8fr]">
      <Card>
        <CardHeader>
          <CardTitle>Cotizador digital</CardTitle>
          <CardDescription>
            Paso {step + 1} de {steps.length}: {steps[step]}
          </CardDescription>
          <div className="flex gap-2 pt-2">
            {steps.map((label, index) => (
              <div
                key={label}
                className={`h-1.5 flex-1 rounded-full ${
                  index <= step ? "bg-primary" : "bg-muted"
                }`}
              />
            ))}
          </div>
        </CardHeader>
        <CardContent>
          <form
            onSubmit={form.handleSubmit(onSubmit)}
            className="space-y-6"
            noValidate
          >
            {step === 0 ? (
              <FieldGroup>
                <Controller
                  name="client_name"
                  control={form.control}
                  render={({ field, fieldState }) => (
                    <Field data-invalid={fieldState.invalid}>
                      <FieldLabel htmlFor={field.name}>Cliente</FieldLabel>
                      <Input {...field} id={field.name} />
                      {fieldState.invalid && (
                        <FieldError errors={[fieldState.error]} />
                      )}
                    </Field>
                  )}
                />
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
              </FieldGroup>
            ) : null}

            {step === 1 ? (
              <FieldGroup>
                <Controller
                  name="service_type"
                  control={form.control}
                  render={({ field }) => (
                    <Field>
                      <FieldLabel>Servicio</FieldLabel>
                      <Select value={field.value} onValueChange={field.onChange}>
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="whatsapp">WhatsApp CRM</SelectItem>
                          <SelectItem value="appointments">Citas</SelectItem>
                          <SelectItem value="quotes">Cotizadores</SelectItem>
                          <SelectItem value="full_suite">Suite completa</SelectItem>
                        </SelectContent>
                      </Select>
                    </Field>
                  )}
                />
                <Controller
                  name="package_tier"
                  control={form.control}
                  render={({ field }) => (
                    <Field>
                      <FieldLabel>Paquete</FieldLabel>
                      <Select value={field.value} onValueChange={field.onChange}>
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="starter">Starter</SelectItem>
                          <SelectItem value="growth">Growth</SelectItem>
                          <SelectItem value="scale">Scale</SelectItem>
                        </SelectContent>
                      </Select>
                    </Field>
                  )}
                />
                <Controller
                  name="hours"
                  control={form.control}
                  render={({ field, fieldState }) => (
                    <Field data-invalid={fieldState.invalid}>
                      <FieldLabel htmlFor={field.name}>Horas estimadas</FieldLabel>
                      <Input
                        {...field}
                        id={field.name}
                        type="number"
                        min={1}
                        step={1}
                      />
                      {fieldState.invalid && (
                        <FieldError errors={[fieldState.error]} />
                      )}
                    </Field>
                  )}
                />
              </FieldGroup>
            ) : null}

            {step === 2 ? (
              <FieldGroup>
                <Controller
                  name="addon_ids"
                  control={form.control}
                  render={({ field }) => (
                    <Field>
                      <FieldLabel>Add-ons</FieldLabel>
                      <div className="grid gap-2">
                        {quoteAddonOptions.map((addon) => {
                          const checked = field.value?.includes(addon.id);
                          return (
                            <label
                              key={addon.id}
                              className="flex cursor-pointer items-center justify-between rounded-lg border px-3 py-2 text-sm"
                            >
                              <span className="flex items-center gap-2">
                                <input
                                  type="checkbox"
                                  checked={checked}
                                  onChange={(event) => {
                                    const next = event.target.checked
                                      ? [...(field.value ?? []), addon.id]
                                      : (field.value ?? []).filter(
                                          (id) => id !== addon.id,
                                        );
                                    field.onChange(next);
                                  }}
                                />
                                {addon.label}
                              </span>
                              <span className="text-muted-foreground">
                                {currency.format(addon.price)}
                              </span>
                            </label>
                          );
                        })}
                      </div>
                    </Field>
                  )}
                />
                <Controller
                  name="tax_rate"
                  control={form.control}
                  render={({ field, fieldState }) => (
                    <Field data-invalid={fieldState.invalid}>
                      <FieldLabel htmlFor={field.name}>IVA (%)</FieldLabel>
                      <Input
                        {...field}
                        id={field.name}
                        type="number"
                        min={0}
                        max={100}
                      />
                      {fieldState.invalid && (
                        <FieldError errors={[fieldState.error]} />
                      )}
                    </Field>
                  )}
                />
                <Controller
                  name="notes"
                  control={form.control}
                  render={({ field }) => (
                    <Field>
                      <FieldLabel htmlFor={field.name}>Notas</FieldLabel>
                      <Textarea {...field} id={field.name} rows={3} />
                    </Field>
                  )}
                />
              </FieldGroup>
            ) : null}

            {step === 3 ? (
              <div className="space-y-3 text-sm">
                <p>
                  <span className="text-muted-foreground">Cliente:</span>{" "}
                  {values.client_name}
                </p>
                <p>
                  <span className="text-muted-foreground">Servicio:</span>{" "}
                  {values.service_type} / {values.package_tier}
                </p>
                <p>
                  <span className="text-muted-foreground">Horas:</span>{" "}
                  {values.hours} × {currency.format(totals.hourlyRate)}
                </p>
                <p>
                  <span className="text-muted-foreground">Add-ons:</span>{" "}
                  {totals.addons.length
                    ? totals.addons.map((addon) => addon.label).join(", ")
                    : "Ninguno"}
                </p>
              </div>
            ) : null}

            <div className="flex justify-between gap-3">
              <Button
                type="button"
                variant="outline"
                disabled={step === 0 || isPending}
                onClick={() => setStep((current) => Math.max(current - 1, 0))}
              >
                Atrás
              </Button>
              {step < steps.length - 1 ? (
                <Button type="button" onClick={goNext}>
                  Siguiente
                </Button>
              ) : (
                <Button type="submit" disabled={isPending}>
                  {isPending ? "Guardando…" : "Guardar cotización"}
                </Button>
              )}
            </div>
          </form>
        </CardContent>
      </Card>

      <Card className="h-fit">
        <CardHeader>
          <CardTitle>Total en vivo</CardTitle>
          <CardDescription>Se recalcula en cada cambio.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-2 text-sm">
          <div className="flex justify-between">
            <span className="text-muted-foreground">Subtotal</span>
            <span>{currency.format(totals.subtotal)}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-muted-foreground">
              IVA ({values.tax_rate ?? 16}%)
            </span>
            <span>{currency.format(totals.taxAmount)}</span>
          </div>
          <div className="flex justify-between border-t pt-2 text-base font-semibold">
            <span>Total</span>
            <span>{currency.format(totals.total)}</span>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
