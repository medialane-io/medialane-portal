import { expect, test } from "bun:test";
import { LIVE_PRICES } from "@/lib/launchpad/live-prices.fixture";
import { exampleRows } from "./service-detail-page";

const rows = [{ label: "Tickets", value: "300" }];
const run = { service: "tickets", count: 300, newCollection: true, newWallets: 300 } as const;

test("an example ends with what it costs at today's prices", () => {
  expect(exampleRows({ rows, run }, LIVE_PRICES)).toEqual([...rows, { label: "Estimated cost", value: "6,056 credits ($60.56)" }]);
});

test("the cost is left out when there is none to show", () => {
  expect(exampleRows({ rows, run }, [])).toEqual(rows);
  expect(exampleRows({ rows }, LIVE_PRICES)).toEqual(rows);
});
