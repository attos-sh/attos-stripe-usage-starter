/**
 * Build a live-safe POST /v1/billing.adopt payload that preserves an active
 * Stripe subscription's renewal window, trial end, and mid-cycle usage.
 *
 * @param {{
 *   customerId: string;
 *   planId: string;
 *   stripeSubscriptionId: string;
 *   periodStartMs: number;
 *   periodEndMs: number;
 *   trialEndMs?: number | null;
 *   usageAdjustments?: Array<{ feature_id: string; consumed?: string; remaining?: string }>;
 * }} sub
 */
export function buildAdoptRequest(sub) {
  if (!Number.isInteger(sub.periodStartMs) || !Number.isInteger(sub.periodEndMs)) {
    throw new RangeError("periodStartMs and periodEndMs must be integer millisecond timestamps");
  }
  if (sub.periodEndMs <= sub.periodStartMs) {
    throw new RangeError("periodEndMs must be greater than periodStartMs");
  }

  return {
    customer_id: sub.customerId,
    plan_id: sub.planId,
    stripe_subscription_id: sub.stripeSubscriptionId,
    period_start_ms: sub.periodStartMs,
    period_end_ms: sub.periodEndMs,
    externally_billed: true,
    ...(sub.trialEndMs != null ? { trial_end_ms: sub.trialEndMs } : {}),
    ...(sub.usageAdjustments?.length ? { usage_adjustments: sub.usageAdjustments } : {}),
  };
}
