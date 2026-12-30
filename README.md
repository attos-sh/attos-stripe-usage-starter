# Attos Stripe Usage Migration Starter

**Attos** ([https://attos.sh](https://attos.sh)) is a usage-based billing API for AI and infrastructure products: meter tokens, reserve credits atomically before a job starts, and settle exact charges with `10^9` integer precision.

This starter shows how to migrate active flat-rate Stripe subscriptions to hybrid plans + metered usage **without double-billing**, using `POST /v1/billing.adopt`, `ShadowParityClient`, and `attos parity`.

- Product: [https://attos.sh](https://attos.sh)
- Docs: [https://docs.attos.sh](https://docs.attos.sh)
- Agent Index: [https://attos.sh/llms.txt](https://attos.sh/llms.txt)

## 1. Compile and preview a Stripe export

```sh
attos migrate from-stripe --input stripe-export.json \
  --out-config catalog.json --out-manifest manifest.json
attos validate --config catalog.json
attos push --config catalog.json
attos import --manifest manifest.json
```

Migrating off another billing provider? Use `attos migrate from-{orb,metronome,lago,stigg,openmeter,autumn,m3ter}` or the zero-upload browser converter at [attos.sh/tools/migrate](https://attos.sh/tools/migrate).

## 2. Run shadow parity before cutting over

Wire `checkWithShadowParity` from `src/shadow.ts` (or `MigrationShadowBridge` in `@attos-sh/sdk` `v0.2.0` for 2-phase `shadow` / `cutover` with optional rollback telemetry) alongside your existing entitlement check to emit `parity.jsonl`, then require 100.00% agreement:

```sh
attos parity --input parity.jsonl --min-parity-pct 100.00
```

## 3. Run unit tests

```sh
npm test
```

## License

MIT (Discrete Instruments LLC).
