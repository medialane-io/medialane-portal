import { describe, expect, test } from "bun:test";
import { estimateRun, type EstimateInput } from "./estimate";
import { LIVE_PRICES } from "./live-prices.fixture";

const total = (input: EstimateInput) => estimateRun(LIVE_PRICES, input)?.total;

describe("the cost of a run", () => {
  test("tickets: collection, artwork, details, ticket type, wallets, tickets and a transaction for each batch of 25", () => {
    expect(total({ service: "tickets", count: 100, newCollection: true, newWallets: 100 })).toBe(2032);
  });

  test("certificates have no ticket type", () => {
    expect(total({ service: "certificates", count: 100, newCollection: true, newWallets: 100 })).toBe(2024);
  });

  test("an existing collection and recipients who already have wallets cost less", () => {
    expect(total({ service: "certificates", count: 100, newCollection: false, newWallets: 0 })).toBe(516);
  });

  test("a catalog pays for a file and its details for each item", () => {
    expect(total({ service: "data-tokenization", count: 100, newCollection: true, newWallets: 0 })).toBe(920);
  });

  test("a catalog sent to recipients creates every item for each of them", () => {
    expect(total({ service: "data-tokenization", count: 10, recipients: 3, newCollection: true, newWallets: 3 })).toBe(249);
    expect(total({ service: "data-tokenization", count: 251, recipients: 2, newCollection: true, newWallets: 0 })).toBeUndefined();
  });

  test("the lines add up to the total, and empty ones are left out", () => {
    const estimate = estimateRun(LIVE_PRICES, { service: "certificates", count: 26, newCollection: false, newWallets: 0 })!;
    expect(estimate.lines).toEqual([
      { label: "Artwork and details", credits: 4 },
      { label: "Certificates", credits: 130 },
      { label: "Transactions", credits: 6 },
    ]);
    expect(estimate.lines.reduce((sum, line) => sum + line.credits, 0)).toBe(estimate.total);
  });

  test("there is no estimate outside 1 to 500", () => {
    for (const count of [0, -1, 1.5, 501, NaN]) {
      expect(estimateRun(LIVE_PRICES, { service: "tickets", count, newCollection: true, newWallets: 0 })).toBeNull();
    }
  });

  test("there is no estimate when a price is missing", () => {
    expect(estimateRun([], { service: "tickets", count: 1, newCollection: true, newWallets: 0 })).toBeNull();
    const noWallets = LIVE_PRICES.filter((rule) => rule.actionKey !== "wallet:deploy");
    expect(estimateRun(noWallets, { service: "tickets", count: 1, newCollection: true, newWallets: 1 })).toBeNull();
  });
});
