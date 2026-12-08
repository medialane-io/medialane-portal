import { costLabel, type PricingRule } from "@/lib/pricing-groups";
import { estimateRun, type EstimateInput, type EstimateService } from "./estimate";

export interface ExampleRun {
  rows: { label: string; value: string }[];
  run?: EstimateInput;
}

export function exampleRows({ rows, run }: ExampleRun, rules: PricingRule[]): ExampleRun["rows"] {
  const estimate = run ? estimateRun(rules, run) : null;
  return estimate ? [...rows, { label: "Estimated cost", value: costLabel(estimate.total) }] : rows;
}

export function startingCost(service: EstimateService, rules: PricingRule[]): string | null {
  const estimate = estimateRun(rules, { service, count: 1, newCollection: false, newWallets: 0 });
  return estimate ? `From ${costLabel(estimate.total)}` : null;
}
