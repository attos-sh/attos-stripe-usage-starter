# AGENTS.md: Attos Stripe Usage Migration Starter

- Documentation index: `https://docs.attos.sh/llms.txt`
- Product index: `https://attos.sh/llms.txt`
- Hosted MCP endpoint: `https://api.attos.sh/mcp`
- Keyless sandbox provisioning: `POST https://api.attos.sh/v1/agent.provision` with `{}`

## Invariants

- Use `POST /v1/billing.adopt` (with `externally_billed: true` when Stripe continues collecting payment) for existing active/trialing subscriptions so renewal dates and trials are preserved without duplicate charges.
- Run `attos push` and `attos import` as dry runs first; pass `--apply` only after inspecting the plan.
- Pass `send_event: false` on shadow `check` calls so parity checks never mutate balances.
- Never commit `.env`, `parity.jsonl`, or live `sk_live_*` keys.
