import { afterEach, expect, mock, test } from "bun:test";
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { Ticket } from "lucide-react";
import type { LaunchpadTask } from "@/hooks/use-launchpad-run";
import { LaunchpadForm } from "./launchpad-form";

afterEach(cleanup);

const words = { title: "IP Ticketing", subtitle: "Create a ticket", working: "Issuing tickets", unit: "ticket", done: "issued" };
const save = mock(() => undefined);
const draft = { id: "r1", status: "DRAFT", spec: { guests: ["a@x.com"] }, quote: { total: 47, lines: [] } };

function show(spec: unknown, unsaved: boolean) {
  const task = {
    run: draft,
    status: "DRAFT",
    busy: false,
    missing: [],
    phase: "idle",
    detail: null,
    error: null,
    balance: 100,
    signer: null,
    client: {},
    save,
    unsaved: () => unsaved,
  } as unknown as LaunchpadTask;
  render(
    <LaunchpadForm task={task} words={words} icon={Ticket} included={[]} steps={[]} spec={spec}>
      <p>Fields</p>
    </LaunchpadForm>,
  );
}

test("a saved run can be paid for", () => {
  show({ name: "x" }, false);
  expect(screen.getByRole("button", { name: "Pay with credits" })).toBeTruthy();
});

test("changes are saved before the run can be paid for", () => {
  show({ name: "y" }, true);
  expect(screen.queryByRole("button", { name: "Pay with credits" })).toBeNull();
  expect(screen.getByText("Save your changes to see the new total.")).toBeTruthy();
  fireEvent.click(screen.getByRole("button", { name: "Save changes" }));
  expect(save).toHaveBeenCalledWith({ name: "y" });
});

test("an incomplete form cannot be saved", () => {
  show(null, true);
  expect((screen.getByRole("button", { name: "Save changes" }) as HTMLButtonElement).disabled).toBe(true);
});
