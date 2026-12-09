import { afterEach, expect, test } from "bun:test";
import { cleanup, render, screen, within } from "@testing-library/react";
import { Flow, RecordCard } from "./visuals";

afterEach(cleanup);

const record = {
  name: "NY #5",
  description: null,
  image: null,
  href: "https://medialane.io/asset/starknet/0x1/5",
  terms: [
    { label: "License", value: "CC BY-SA" },
    { label: "AI policy", value: "Training Only" },
  ],
};

test("the record card lists the asset's terms", () => {
  render(<RecordCard record={record} />);
  const card = screen.getByRole("figure", { name: "NY #5" });
  expect(within(card).getByText("License").nextSibling?.textContent).toBe("CC BY-SA");
});

test("the record card names the asset once and links to it", () => {
  render(<RecordCard record={record} />);
  const card = screen.getByRole("figure", { name: "NY #5" });
  expect(within(card).queryByText("Medialane record")).toBeNull();
  expect(within(card).getByRole("link").textContent).toBe("View this asset on medialane.io");
});

test("the record card marks the asset's AI policy among the three", () => {
  render(<RecordCard record={record} />);
  const policies = screen.getAllByRole("listitem").map((item) => [item.textContent, item.getAttribute("aria-current")]);
  expect(policies).toEqual([
    ["Allowed", null],
    ["Training Only", "true"],
    ["Not Allowed", null],
  ]);
});

test("a flow reads in order, with the label of each connection", () => {
  render(
    <Flow
      label="Settlement"
      nodes={[
        { title: "Buyer", icon: "user" },
        { title: "Marketplace contract", icon: "contract", link: "Payment" },
        { title: "Seller", icon: "user", link: "Payment" },
      ]}
    />,
  );
  const flow = screen.getByRole("list", { name: "Settlement" });
  expect(flow.textContent).toBe("BuyerPaymentMarketplace contractPaymentSeller");
});
