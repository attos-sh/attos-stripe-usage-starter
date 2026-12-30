import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { buildAdoptRequest } from "../src/adopt.mjs";

test("buildAdoptRequest preserves renewal window, trial end, and mid-cycle usage", () => {
  const payload = buildAdoptRequest({
    customerId: "cust_acme",
    planId: "pro",
    stripeSubscriptionId: "sub_123",
    periodStartMs: 1_760_000_000_000,
    periodEndMs: 1_762_592_000_000,
    trialEndMs: 1_760_604_800_000,
    usageAdjustments: [{ feature_id: "api_calls", consumed: "4200" }],
  });

  assert.deepEqual(payload, {
    customer_id: "cust_acme",
    plan_id: "pro",
    stripe_subscription_id: "sub_123",
    period_start_ms: 1_760_000_000_000,
    period_end_ms: 1_762_592_000_000,
    externally_billed: true,
    trial_end_ms: 1_760_604_800_000,
    usage_adjustments: [{ feature_id: "api_calls", consumed: "4200" }],
  });
});

test("buildAdoptRequest rejects inverted period bounds", () => {
  assert.throws(
    () =>
      buildAdoptRequest({
        customerId: "cust_bad",
        planId: "pro",
        stripeSubscriptionId: "sub_bad",
        periodStartMs: 2000,
        periodEndMs: 1000,
      }),
    RangeError,
  );
});

test("catalog.json defines hybrid tiers and omits admin-only models", () => {
  const catalog = JSON.parse(readFileSync(new URL("../catalog.json", import.meta.url), "utf8"));
  assert.equal("models" in catalog, false);
  assert.deepEqual(
    catalog.plans.map((p) => p.id),
    ["free", "pro", "scale"],
  );
});
