import assert from "node:assert/strict";
import { describe, it } from "node:test";

import { consumeRateLimit } from "../lib/rate-limit.ts";

describe("inquiry rate limit", () => {
  it("allows requests under the limit", () => {
    const key = `test-allow-${Date.now()}`;
    assert.equal(consumeRateLimit(key, 3, 60_000).ok, true);
    assert.equal(consumeRateLimit(key, 3, 60_000).ok, true);
    assert.equal(consumeRateLimit(key, 3, 60_000).ok, true);
  });

  it("blocks when the window is exhausted", () => {
    const key = `test-block-${Date.now()}`;
    consumeRateLimit(key, 2, 60_000);
    consumeRateLimit(key, 2, 60_000);
    const blocked = consumeRateLimit(key, 2, 60_000);
    assert.equal(blocked.ok, false);
    if (!blocked.ok) {
      assert.ok(blocked.retryAfterSec >= 1);
    }
  });
});
