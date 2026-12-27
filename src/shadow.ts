import {
  AttosClient,
  ShadowParityClient,
  createJsonlFileSink,
  type BalancesCheckResponse,
} from "@attos-sh/sdk";

const attos = new AttosClient({
  baseUrl: process.env.ATTOS_GATEWAY_URL ?? "https://api.attos.sh",
  apiKey: process.env.ATTOS_API_KEY!,
  cache: { enabled: true },
});

const parity = new ShadowParityClient({
  sink: createJsonlFileSink("parity.jsonl"),
});

export async function checkWithShadowParity(
  customerId: string,
  featureId: string,
  legacyCheck: () => Promise<BalancesCheckResponse>,
): Promise<BalancesCheckResponse> {
  const req = { customer_id: customerId, feature_id: featureId, required: "1" };
  return parity.shadowCheck(
    req,
    legacyCheck,
    () => attos.check({ ...req, send_event: false }),
  );
}
