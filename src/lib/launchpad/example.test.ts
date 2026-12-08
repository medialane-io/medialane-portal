import { expect, test } from "bun:test";
import { LIVE_PRICES } from "./live-prices.fixture";
import { exampleRows, startingCost } from "./example";

const rows = [{ label: "Tickets", value: "300" }];
const run = { service: "tickets", count: 300, newCollection: true, newWallets: 300 } as const;

test("an example ends with what it costs at today's prices", () => {
  expect(exampleRows({ rows, run }, LIVE_PRICES)).toEqual([...rows, { label: "Estimated cost", value: "6,056 credits ($60.56)" }]);
});

test("the cost is left out when there is none to show", () => {
  expect(exampleRows({ rows, run }, [])).toEqual(rows);
  expect(exampleRows({ rows }, LIVE_PRICES)).toEqual(rows);
});

test("a run starts at one asset, in a collection that exists, for someone with a wallet", () => {
  expect(startingCost("tickets", LIVE_PRICES)).toBe("From 20 credits ($0.20)");
  expect(startingCost("certificates", LIVE_PRICES)).toBe("From 12 credits ($0.12)");
  expect(startingCost("data-tokenization", [])).toBeNull();
});
