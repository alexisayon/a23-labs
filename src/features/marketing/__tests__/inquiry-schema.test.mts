import assert from "node:assert/strict";
import { describe, it } from "node:test";

import { createInquirySchema } from "../types/schemas.ts";

const messages = {
  name: "name",
  email: "email",
  interest: "interest",
  message: "message",
  check: "check",
};

describe("inquiry schema", () => {
  it("accepts a valid diagnosis inquiry", () => {
    const parsed = createInquirySchema(messages).safeParse({
      name: "Alex",
      email: "alex@example.com",
      interest: "diagnosis",
      message: "Need a review of an abandoned CRM setup.",
      company_website: "",
      budget: "sm",
      timeline: "soon",
    });
    assert.equal(parsed.success, true);
  });

  it("rejects short messages and bad email", () => {
    const parsed = createInquirySchema(messages).safeParse({
      name: "A",
      email: "nope",
      interest: "web",
      message: "short",
      company_website: "",
    });
    assert.equal(parsed.success, false);
  });

  it("keeps honeypot field in shape", () => {
    const parsed = createInquirySchema(messages).safeParse({
      name: "Alexis",
      email: "a@b.co",
      interest: "product",
      message: "Building a scheduling product for shops.",
      company_website: "http://spam.test",
    });
    assert.equal(parsed.success, true);
  });
});
