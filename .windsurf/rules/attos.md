---
trigger: model_decision
description: "Attos zero-downtime Stripe adoption and shadow-parity migration rules"
---

# Attos Stripe Migration Rules

- Docs index: `https://docs.attos.sh/llms.txt` | Keyless sandbox: `POST https://api.attos.sh/v1/agent.provision`
- Use `POST /v1/billing.adopt` for existing Stripe subscriptions so renewal dates and trials stay intact with zero double-billing.
- Use `MigrationShadowBridge` / `ShadowParityClient` from `@attos-sh/sdk` to verify parity before cutover.
- Never use floating-point math for billing amounts; omit admin-only `models` from tenant `catalog.json`.
