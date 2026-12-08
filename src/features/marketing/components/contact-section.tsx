"use client";

import Link from "next/link";
import { zodResolver } from "@hookform/resolvers/zod";
import { useEffect, useId, useState, useTransition } from "react";
import { useForm } from "react-hook-form";

import { submitInquiryAction } from "@/features/marketing/actions/inquiry";
import { getContactChannels } from "@/features/marketing/contact-config";
import { ctaClassName } from "@/features/marketing/components/cta";
import { Container } from "@/features/marketing/components/container";
import { useLocale } from "@/features/marketing/components/locale-provider";
import {
  createInquirySchema,
  type InquiryFormValues,
} from "@/features/marketing/types/schemas";

export function ContactSection() {
  const { locale, copy } = useLocale();
  const channels = getContactChannels();
  const [serverError, setServerError] = useState<string | null>(null);
  const [sentEmail, setSentEmail] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();
  const statusId = useId();

  const form = useForm<InquiryFormValues>({
    resolver: zodResolver(createInquirySchema(copy.form.errors)),
    defaultValues: {
      name: "",
      email: "",
      interest: "",
      message: "",
      company_website: "",
    },
  });

  function onSubmit(values: InquiryFormValues) {
    setServerError(null);
    startTransition(async () => {
      const result = await submitInquiryAction(values, locale);
      if (!result.ok) {
        setServerError(result.error);
        return;
      }
      setSentEmail(values.email);
      form.reset();
    });
  }

  useEffect(() => {
    if (form.formState.submitCount === 0) return;
    void form.trigger();
  }, [form, locale]);

  return (
    <section
      id="contact"
      aria-labelledby="contact-title"
      className="a23-flow-in scroll-mt-24 border-t border-[var(--a23-line)] py-24 lg:py-32"
    >
      <Container className="grid gap-14 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-5">
          <span aria-hidden="true" className="mb-6 block h-12 w-1 bg-[#F26A38]" />
          <p className="a23-caption">{copy.contact.index}</p>
          <h2
            id="contact-title"
            className="a23-display mt-5 text-[clamp(2.6rem,5vw,4.5rem)] leading-[0.92] tracking-[-0.045em]"
          >
            {copy.contact.title}
          </h2>
          <p className="mt-6 max-w-sm text-lg leading-relaxed text-[var(--a23-muted)]">
            {copy.contact.body}
          </p>
          <p className="a23-caption mt-8 text-[#F3F0E8]">
            {copy.contact.replyExpectation}
          </p>

          <div className="mt-10 border-t border-[var(--a23-line)] pt-8">
            <p className="a23-caption">{copy.contact.channelsLabel}</p>
            <ul className="mt-4 grid gap-3">
              {channels.emailHref ? (
                <li>
                  <a
                    href={channels.emailHref}
                    className="inline-flex min-h-11 items-center text-[#F3F0E8] transition-colors hover:text-[#F26A38]"
                  >
                    <span className="a23-caption mr-3 text-[var(--a23-caption)]">
                      {copy.contact.emailLabel}
                    </span>
                    {channels.email}
                  </a>
                </li>
              ) : null}
              {channels.whatsappHref ? (
                <li>
                  <a
                    href={channels.whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-11 items-center text-[#F3F0E8] transition-colors hover:text-[#F26A38]"
                  >
                    <span className="a23-caption mr-3 text-[var(--a23-caption)]">
                      {copy.contact.whatsappLabel}
                    </span>
                    WhatsApp
                    <span className="sr-only"> ({copy.a11y.opensNewTab})</span>
                  </a>
                </li>
              ) : null}
              {!channels.emailHref && !channels.whatsappHref ? (
                <li className="text-sm leading-relaxed text-[var(--a23-muted)]">
                  {copy.contact.channelsTodo}
                </li>
              ) : null}
            </ul>
          </div>
        </div>

        <div className="lg:col-span-7">
          {sentEmail ? (
            <div
              role="status"
              aria-live="polite"
              className="border-t border-[var(--a23-line)] pt-8"
            >
              <p className="a23-caption text-[#F26A38]">{copy.form.sent}</p>
              <p className="a23-display mt-4 text-4xl tracking-[-0.04em]">
                {copy.form.sentTitle}
              </p>
              <p className="mt-4 max-w-md leading-relaxed text-[var(--a23-muted)]">
                {copy.form.sentDetail.replace("{email}", sentEmail)}
              </p>
              <button
                type="button"
                className={ctaClassName("secondary", "mt-8")}
                onClick={() => setSentEmail(null)}
              >
                {copy.form.another}
              </button>
            </div>
          ) : (
            <form
              onSubmit={form.handleSubmit(onSubmit)}
              noValidate
              className="grid gap-7"
            >
              <div
                className="pointer-events-none absolute -left-[9999px] h-px w-px overflow-hidden opacity-0"
                aria-hidden="true"
              >
                <label>
                  {copy.form.honeypot}
                  <input
                    type="text"
                    tabIndex={-1}
                    autoComplete="off"
                    {...form.register("company_website")}
                  />
                </label>
              </div>

              <Field
                id="inquiry-name"
                label={copy.form.name}
                required
                requiredLabel={copy.a11y.required}
                requiredMark={copy.form.requiredMark}
                error={form.formState.errors.name?.message}
              >
                <input
                  id="inquiry-name"
                  className="a23-field"
                  autoComplete="name"
                  required
                  placeholder={copy.form.namePlaceholder}
                  aria-invalid={Boolean(form.formState.errors.name)}
                  aria-describedby={
                    form.formState.errors.name ? "inquiry-name-error" : undefined
                  }
                  {...form.register("name")}
                />
              </Field>

              <Field
                id="inquiry-email"
                label={copy.form.email}
                required
                requiredLabel={copy.a11y.required}
                requiredMark={copy.form.requiredMark}
                error={form.formState.errors.email?.message}
              >
                <input
                  id="inquiry-email"
                  type="email"
                  className="a23-field"
                  autoComplete="email"
                  inputMode="email"
                  required
                  placeholder={copy.form.emailPlaceholder}
                  aria-invalid={Boolean(form.formState.errors.email)}
                  aria-describedby={
                    form.formState.errors.email
                      ? "inquiry-email-error"
                      : undefined
                  }
                  {...form.register("email")}
                />
              </Field>

              <Field
                id="inquiry-interest"
                label={copy.form.interest}
                required
                requiredLabel={copy.a11y.required}
                requiredMark={copy.form.requiredMark}
                error={form.formState.errors.interest?.message}
              >
                <div className="a23-select-wrap">
                  <select
                    id="inquiry-interest"
                    className="a23-field a23-select"
                    required
                    aria-invalid={Boolean(form.formState.errors.interest)}
                    aria-describedby={
                      form.formState.errors.interest
                        ? "inquiry-interest-error"
                        : undefined
                    }
                    {...form.register("interest")}
                  >
                    <option value="">{copy.form.interestPlaceholder}</option>
                    {copy.form.interests.map((option) => (
                      <option key={option.value} value={option.value}>
                        {option.label}
                      </option>
                    ))}
                  </select>
                </div>
              </Field>

              <Field
                id="inquiry-message"
                label={copy.form.message}
                required
                requiredLabel={copy.a11y.required}
                requiredMark={copy.form.requiredMark}
                error={form.formState.errors.message?.message}
              >
                <textarea
                  id="inquiry-message"
                  rows={5}
                  className="a23-field resize-y"
                  required
                  placeholder={copy.form.messagePlaceholder}
                  aria-invalid={Boolean(form.formState.errors.message)}
                  aria-describedby={
                    form.formState.errors.message
                      ? "inquiry-message-error"
                      : undefined
                  }
                  {...form.register("message")}
                />
              </Field>

              <div
                id={statusId}
                role="status"
                aria-live="polite"
                className="min-h-5"
              >
                {serverError ? (
                  <p className="text-sm text-[#F26A38]">{serverError}</p>
                ) : null}
              </div>

              <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
                <button
                  type="submit"
                  className={ctaClassName("primary")}
                  disabled={isPending}
                  aria-describedby={statusId}
                >
                  {isPending ? copy.form.sending : copy.form.submit}
                  <span aria-hidden="true" className="h-px w-6 bg-current" />
                </button>
                <p className="max-w-xs text-sm leading-relaxed text-[var(--a23-muted)]">
                  {copy.form.privacyBefore}
                  <Link
                    href="/privacidad"
                    className="text-[#F3F0E8] underline decoration-[#F3F0E8]/35 underline-offset-4 transition-colors hover:text-[#F26A38]"
                  >
                    {copy.form.privacyLink}
                  </Link>
                  {copy.form.privacyAfter}
                </p>
              </div>
            </form>
          )}
        </div>
      </Container>
    </section>
  );
}

function Field({
  id,
  label,
  error,
  children,
  required,
  requiredLabel,
  requiredMark,
}: {
  id: string;
  label: string;
  error?: string;
  children: React.ReactNode;
  required?: boolean;
  requiredLabel?: string;
  requiredMark?: string;
}) {
  return (
    <label className="a23-label" htmlFor={id}>
      <span>
        {label}
        {required ? (
          <span className="ml-1 text-[#F26A38]" aria-hidden="true">
            {requiredMark}
          </span>
        ) : null}
        {required && requiredLabel ? (
          <span className="sr-only"> ({requiredLabel})</span>
        ) : null}
      </span>
      {children}
      {error ? (
        <span id={`${id}-error`} className="a23-error" role="alert">
          {error}
        </span>
      ) : null}
    </label>
  );
}
