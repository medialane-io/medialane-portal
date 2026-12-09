import { expect, test } from "bun:test";
import { LIVE_PRICES } from "./live-prices.fixture";
import { startingCost } from "./example";

test("a service starts at one asset, in a collection that exists, for someone with a wallet", () => {
  expect(startingCost("tickets", LIVE_PRICES)).toBe("From 20 credits ($0.20)");
  expect(startingCost("certificates", LIVE_PRICES)).toBe("From 12 credits ($0.12)");
  expect(startingCost("data-tokenization", [])).toBeNull();
});
