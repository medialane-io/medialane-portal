import { describe, expect, test } from "bun:test";
import type { LaunchpadRun, RunReport } from "@medialane/sdk";
import { isReport, recipientRows, recipientsCsv, reportFileName, reportJson } from "./report";

const report = {
  id: "run1",
  service: "certificate-emission",
  status: "COMPLETED",
  spec: { guests: ["a@example.com", "b,c@example.com"] },
  quote: null,
  creditsHeld: 10,
  creditsSpent: 8,
  progress: {
    wallets: { "a@example.com": "0xa1", "b,c@example.com": "0xb2", "d@example.com": { status: "PENDING" } },
    batches: { "0": { txHash: "0x1", status: "SUCCEEDED" } },
  },
  createdAt: "2026-12-15T00:00:00.000Z",
  refunded: 2,
  finishedAt: "2026-12-15T01:00:00.000Z",
} as RunReport;

describe("run report", () => {
  test("a finished run is a report, a live run is not", () => {
    expect(isReport(report)).toBe(true);
    const live = { id: "run2", service: "certificate-emission", status: "RUNNING", spec: {}, quote: null, creditsHeld: 0, creditsSpent: 0, progress: {}, createdAt: "", updatedAt: "" };
    expect(isReport(live as LaunchpadRun)).toBe(false);
  });

  test("recipients are the guests with a wallet", () => {
    expect(recipientRows(report)).toEqual([
      ["a@example.com", "0xa1"],
      ["b,c@example.com", "0xb2"],
    ]);
  });

  test("the recipients file is CSV with quoted fields where needed", () => {
    expect(recipientsCsv(report)).toBe('recipient,wallet\na@example.com,0xa1\n"b,c@example.com",0xb2\n');
  });

  test("a run without guests has only the header", () => {
    expect(recipientsCsv({ ...report, progress: {} } as RunReport)).toBe("recipient,wallet\n");
  });

  test("the report file is the whole report, and file names carry the service and run", () => {
    expect(JSON.parse(reportJson(report))).toEqual(JSON.parse(JSON.stringify(report)));
    expect(reportFileName(report, "recipients", "csv")).toBe("certificate-emission-run1-recipients.csv");
  });
});
