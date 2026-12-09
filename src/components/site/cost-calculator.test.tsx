import { afterEach, describe, expect, test } from "bun:test";
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { LIVE_PRICES } from "@/lib/launchpad/live-prices.fixture";
import { CostCalculator } from "./cost-calculator";

afterEach(cleanup);

const count = () => screen.getByLabelText("Recipients");
const total = () => screen.queryByTestId("estimate-total")?.textContent;

describe("the cost calculator", () => {
  test("starts with 100 recipients who all need a wallet", () => {
    render(<CostCalculator rules={LIVE_PRICES} service="tickets" />);
    expect(total()).toBe("2,032 credits ($20.32)");
  });

  test("wallets follow the number of recipients until they are changed", () => {
    render(<CostCalculator rules={LIVE_PRICES} service="certificates" />);
    fireEvent.change(count(), { target: { value: "25" } });
    expect((screen.getByLabelText("Recipients who need a wallet") as HTMLInputElement).value).toBe("25");
    fireEvent.change(screen.getByLabelText("Recipients who need a wallet"), { target: { value: "0" } });
    fireEvent.click(screen.getByLabelText("Create a new collection"));
    expect(total()).toBe("132 credits ($1.32)");
  });

  test("wallets are never more than the recipients", () => {
    render(<CostCalculator rules={LIVE_PRICES} service="certificates" />);
    fireEvent.change(screen.getByLabelText("Recipients who need a wallet"), { target: { value: "90" } });
    fireEvent.change(count(), { target: { value: "10" } });
    expect(total()).toBe("215 credits ($2.15)");
  });

  test("explains the limit for an empty field or a number above it", () => {
    render(<CostCalculator rules={LIVE_PRICES} service="tickets" />);
    for (const value of ["", "501"]) {
      fireEvent.change(count(), { target: { value } });
      expect(total()).toBeUndefined();
      expect(screen.getByText("A service can have 1 to 500. Larger lists can be split across several.")).toBeTruthy();
    }
  });

  test("a catalog asks for items and has no wallets", () => {
    render(<CostCalculator rules={LIVE_PRICES} service="data-tokenization" />);
    expect(screen.queryByLabelText("Recipients who need a wallet")).toBeNull();
    expect(screen.getByLabelText("Items")).toBeTruthy();
    expect(total()).toBe("920 credits ($9.20)");
  });

  test("a catalog can be sent to recipients", () => {
    render(<CostCalculator rules={LIVE_PRICES} service="data-tokenization" />);
    fireEvent.change(screen.getByLabelText("Items"), { target: { value: "10" } });
    fireEvent.change(screen.getByLabelText("Recipients (optional)"), { target: { value: "3" } });
    expect((screen.getByLabelText("Recipients who need a wallet") as HTMLInputElement).value).toBe("3");
    expect(total()).toBe("249 credits ($2.49)");
    fireEvent.change(screen.getByLabelText("Recipients (optional)"), { target: { value: "60" } });
    expect(total()).toBeUndefined();
    expect(screen.getByText("A service can create up to 500 assets. This one would create 600.")).toBeTruthy();
  });

  test("offers every service when none is given", () => {
    render(<CostCalculator rules={LIVE_PRICES} />);
    fireEvent.change(screen.getByLabelText("Service"), { target: { value: "certificates" } });
    expect(total()).toBe("2,024 credits ($20.24)");
  });
});
