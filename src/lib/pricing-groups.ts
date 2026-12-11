export interface PricingRule {
  actionKey: string;
  chain: string;
  service: string;
  credits: number;
}

export interface PriceRow {
  label: string;
  credits: number;
}

export interface PriceGroups {
  runs: PriceRow[];
  api: PriceRow[];
}

export const TRANSACTION = ["paymaster:invoke-build", "paymaster:invoke-execute"];
export const NEW_WALLET = ["wallet:deploy", "paymaster:deploy-build", "paymaster:deploy-execute"];

const RUN_ACTIONS: [label: string, actions: string[]][] = [
  ["Create a collection", ["intent:create-collection", ...TRANSACTION]],
  ["Create a ticket type", ["intent:create-tier", ...TRANSACTION]],
  ["Store a file", ["metadata:upload-file"]],
  ["Store an item's metadata", ["metadata:upload-json"]],
  ["Create an item", ["intent:mint"]],
  ["Send an asset to a recipient", ["issuance:emission"]],
  ["Create a wallet for a new recipient", NEW_WALLET],
  ["Transaction for each batch of up to 25", TRANSACTION],
];

const API_ACTIONS: [label: string, actions: string[]][] = [
  ["Read or query", ["read"]],
  ["Deploy a coin", ["intent:create-coin"]],
  ["Launch a coin on Ekubo", ["intent:launch-coin"]],
  ["List an asset for sale", ["intent:listing"]],
  ["Make an offer", ["intent:offer"]],
  ["Cancel an order", ["intent:cancel"]],
  ["Buy an asset", ["intent:fulfill"]],
  ["Counter an offer", ["intent:counter-offer"]],
  ["Checkout", ["intent:checkout"]],
];

export function defaultCredits(rules: PricingRule[]): Map<string, number> {
  return new Map(rules.filter((rule) => rule.chain === "ALL" && rule.service === "ALL").map((rule) => [rule.actionKey, rule.credits]));
}

export function creditsFor(prices: Map<string, number>, actions: string[]): number | null {
  let total = 0;
  for (const action of actions) {
    const credits = prices.get(action);
    if (credits === undefined) return null;
    total += credits;
  }
  return total;
}

export function groupPricing(rules: PricingRule[] | undefined): PriceGroups {
  const prices = defaultCredits(rules ?? []);
  const rowsFor = (actions: typeof RUN_ACTIONS): PriceRow[] =>
    actions.flatMap(([label, keys]) => {
      const credits = creditsFor(prices, keys);
      return credits === null ? [] : [{ label, credits }];
    });
  return { runs: rowsFor(RUN_ACTIONS), api: rowsFor(API_ACTIONS) };
}

export const creditsLabel = (credits: number): string => `${credits.toLocaleString("en-US")} ${credits === 1 ? "credit" : "credits"}`;

export const costLabel = (credits: number): string => `${creditsLabel(credits)} ($${(credits / 100).toFixed(2)})`;
