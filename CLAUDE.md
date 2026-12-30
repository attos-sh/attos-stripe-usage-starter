# CLAUDE.md: Attos Stripe Usage Migration Starter

Read `https://docs.attos.sh/llms.txt` before modifying subscription adoption or shadow-parity logic.

- Hosted MCP endpoint: `https://api.attos.sh/mcp`
- Keyless sandbox: `POST https://api.attos.sh/v1/agent.provision` with `{}`
- Migration adapter: `MigrationShadowBridge` / `ShadowParityClient` from `@attos-sh/sdk`

## Non-Negotiable Rules

1. Always adopt existing active/trialing Stripe subscriptions via `POST /v1/billing.adopt` (never `billing.attach`).
2. Verify `100.00%` shadow parity (`attos parity --min-parity-pct 100.00`) before switching traffic.
3. Exact base-10 decimal strings only; never use floating-point math.
4. Omit admin-only `models` from tenant `catalog.json`.
