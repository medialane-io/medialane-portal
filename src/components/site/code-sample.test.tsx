import { afterEach, expect, mock, test } from "bun:test";
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { CodeSample } from "./code-sample";

afterEach(cleanup);

const samples = [
  { label: "curl", code: "curl https://api.medialane.io" },
  { label: "TypeScript", code: "new MedialaneClient()" },
];

test("shows one sample at a time and switches with a click", () => {
  render(<CodeSample samples={samples} />);
  expect(screen.getByRole("tabpanel").textContent).toContain("curl https://api.medialane.io");
  fireEvent.click(screen.getByRole("tab", { name: "TypeScript" }));
  expect(screen.getByRole("tabpanel").textContent).toContain("new MedialaneClient()");
});

test("the arrow keys move between samples and keep the focus", () => {
  render(<CodeSample samples={samples} />);
  fireEvent.keyDown(screen.getByRole("tab", { name: "curl" }), { key: "ArrowRight" });
  const second = screen.getByRole("tab", { name: "TypeScript" });
  expect(second.getAttribute("aria-selected")).toBe("true");
  expect(document.activeElement).toBe(second);
  fireEvent.keyDown(second, { key: "ArrowRight" });
  expect(screen.getByRole("tab", { name: "curl" }).getAttribute("aria-selected")).toBe("true");
});

test("copies the sample on screen", async () => {
  const writeText = mock<(text: string) => Promise<void>>(async () => undefined);
  Object.defineProperty(navigator, "clipboard", { value: { writeText }, configurable: true });
  render(<CodeSample samples={samples} />);
  fireEvent.click(screen.getByRole("button", { name: "Copy" }));
  expect(await screen.findByRole("button", { name: "Copied" })).toBeTruthy();
  expect(writeText).toHaveBeenCalledWith("curl https://api.medialane.io");
  fireEvent.click(screen.getByRole("tab", { name: "TypeScript" }));
  expect(screen.getByRole("button", { name: "Copy" })).toBeTruthy();
});
