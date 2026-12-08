import { z } from "zod";

export const inquiryInterestValues = [
  "product",
  "web",
  "automation",
  "existing",
  "redesign",
  "diagnosis",
  "unsure",
] as const;

export const inquiryBudgetValues = ["", "na", "xs", "sm", "md", "lg"] as const;
export const inquiryTimelineValues = [
  "",
  "na",
  "soon",
  "quarter",
  "later",
] as const;

export type InquiryErrorMessages = {
  name: string;
  email: string;
  interest: string;
  message: string;
  check: string;
};

export function createInquirySchema(messages: InquiryErrorMessages) {
  return z.object({
    name: z.string().trim().min(2, messages.name).max(80),
    email: z.string().trim().email(messages.email).max(160),
    interest: z
      .string()
      .min(1, messages.interest)
      .refine(
        (value): value is (typeof inquiryInterestValues)[number] =>
          (inquiryInterestValues as readonly string[]).includes(value),
        messages.interest,
      ),
    message: z.string().trim().min(12, messages.message).max(2000),
    company_website: z.string().max(200),
    budget: z.string().max(40).optional().default(""),
    timeline: z.string().max(40).optional().default(""),
    turnstileToken: z.string().max(2048).optional().default(""),
  });
}

export type InquiryFormValues = z.input<
  ReturnType<typeof createInquirySchema>
>;
