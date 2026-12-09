import { NEW_WALLET, TRANSACTION, creditsFor, defaultCredits, type PricingRule } from "@/lib/pricing-groups";

export type EstimateService = "data-tokenization" | "tickets" | "certificates";

export interface EstimateInput {
  service: EstimateService;
  count: number;
  recipients?: number;
  newCollection: boolean;
  newWallets: number;
}

export interface Estimate {
  lines: { label: string; credits: number }[];
  total: number;
}

export const MAX_RUN_SIZE = 500;
export const RUN_BATCH_SIZE = 25;

export const assetsFor = (items: number, recipients: number) => items * Math.max(1, recipients);

const ASSETS: Record<EstimateService, { label: string; action: string }> = {
  "data-tokenization": { label: "Items", action: "intent:mint" },
  tickets: { label: "Tickets", action: "issuance:emission" },
  certificates: { label: "Certificates", action: "issuance:emission" },
};

export function estimateRun(rules: PricingRule[], { service, count, recipients = 0, newCollection, newWallets }: EstimateInput): Estimate | null {
  const catalog = service === "data-tokenization";
  const assets = catalog ? assetsFor(count, recipients) : count;
  if (!Number.isInteger(assets) || assets < 1 || assets > MAX_RUN_SIZE) return null;

  const prices = defaultCredits(rules);
  const ticketType = service === "tickets" ? 1 : 0;
  const collections = newCollection ? 1 : 0;
  const records = catalog ? count : 1;
  const transactions = collections + ticketType + Math.ceil(assets / RUN_BATCH_SIZE);

  const charges: [label: string, actions: string[], units: number][] = [
    ["New collection", ["intent:create-collection"], collections],
    [catalog ? "Files and details" : "Artwork and details", ["metadata:upload-file", "metadata:upload-json"], records],
    ["Ticket type", ["intent:create-tier"], ticketType],
    ["Wallets for new recipients", NEW_WALLET, newWallets],
    [ASSETS[service].label, [ASSETS[service].action], assets],
    ["Transactions", TRANSACTION, transactions],
  ];

  const lines: Estimate["lines"] = [];
  for (const [label, actions, units] of charges) {
    if (units === 0) continue;
    const credits = creditsFor(prices, actions);
    if (credits === null) return null;
    lines.push({ label, credits: credits * units });
  }
  return { lines, total: lines.reduce((sum, line) => sum + line.credits, 0) };
}
