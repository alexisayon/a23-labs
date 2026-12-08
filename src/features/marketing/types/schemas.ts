import { z } from "zod";

export const inquiryInterestValues = [
  "product",
  "web",
  "automation",
  "existing",
  "redesign",
  "unsure",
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
  });
}

export type InquiryFormValues = z.input<
  ReturnType<typeof createInquirySchema>
>;
