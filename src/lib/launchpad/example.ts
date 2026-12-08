import { costLabel, type PricingRule } from "@/lib/pricing-groups";
import { estimateRun, type EstimateInput } from "./estimate";

export interface ExampleRun {
  rows: { label: string; value: string }[];
  run?: EstimateInput;
}

export function exampleRows({ rows, run }: ExampleRun, rules: PricingRule[]): ExampleRun["rows"] {
  const estimate = run ? estimateRun(rules, run) : null;
  return estimate ? [...rows, { label: "Estimated cost", value: costLabel(estimate.total) }] : rows;
}
