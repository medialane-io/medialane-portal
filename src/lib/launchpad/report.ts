import type { LaunchpadRun, RunReport } from "@medialane/sdk";

export type RunView = LaunchpadRun | RunReport;

export const isReport = (run: RunView): run is RunReport => "finishedAt" in run;

const csvField = (value: string) => (/[",\n\r]/.test(value) ? `"${value.replace(/"/g, '""')}"` : value);

export function recipientRows(report: RunReport): [string, string][] {
  const wallets = (report.progress as { wallets?: Record<string, unknown> } | null)?.wallets ?? {};
  return Object.entries(wallets).filter((entry): entry is [string, string] => typeof entry[1] === "string");
}

export function recipientsCsv(report: RunReport): string {
  const rows = [["recipient", "wallet"], ...recipientRows(report)];
  return rows.map((row) => row.map(csvField).join(",")).join("\n") + "\n";
}

export const reportJson = (report: RunReport) => JSON.stringify(report, null, 2) + "\n";

export const reportFileName = (report: RunReport, kind: "report" | "recipients", extension: "json" | "csv") =>
  `${report.service}-${report.id}-${kind}.${extension}`;
