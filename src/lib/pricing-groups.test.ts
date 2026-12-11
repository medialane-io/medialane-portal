import { describe, expect, test } from "bun:test";
import { groupPricing, type PricingRule } from "./pricing-groups";
import { LIVE_PRICES } from "./launchpad/live-prices.fixture";

const rule = (actionKey: string, credits: number, overrides: Partial<PricingRule> = {}): PricingRule => ({
  actionKey,
  chain: "ALL",
  service: "ALL",
  credits,
  ...overrides,
});

describe("grouping the live price list", () => {
  test("a run action's price includes every charge it makes", () => {
    expect(groupPricing(LIVE_PRICES).runs).toEqual([
      { label: "Create a collection", credits: 8 },
      { label: "Create a ticket type", credits: 8 },
      { label: "Store a file", credits: 2 },
      { label: "Store an item's metadata", credits: 2 },
      { label: "Create an item", credits: 5 },
      { label: "Send an asset to a recipient", credits: 5 },
      { label: "Create a wallet for a new recipient", credits: 15 },
      { label: "Transaction for each batch of up to 25", credits: 3 },
    ]);
  });

  test("an action with a missing charge is left out", () => {
    expect(groupPricing([rule("wallet:deploy", 5), rule("metadata:upload-file", 2)]).runs).toEqual([{ label: "Store a file", credits: 2 }]);
  });

  test("API calls keep their own price, in a fixed order", () => {
    expect(groupPricing([rule("intent:offer", 2), rule("read", 1)]).api).toEqual([
      { label: "Read or query", credits: 1 },
      { label: "Make an offer", credits: 2 },
    ]);
  });

  test("only the default rule counts, never a per-chain or per-service override", () => {
    const { runs } = groupPricing([rule("intent:mint", 5), rule("intent:mint", 9, { chain: "STARKNET" }), rule("intent:mint", 7, { service: "pop-protocol" })]);
    expect(runs).toEqual([{ label: "Create an item", credits: 5 }]);
  });

  test("an unavailable price list gives empty groups", () => {
    expect(groupPricing(undefined)).toEqual({ runs: [], api: [] });
  });
});
