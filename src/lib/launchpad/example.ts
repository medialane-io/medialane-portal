import { costLabel, type PricingRule } from "@/lib/pricing-groups";
import { estimateRun, type EstimateService } from "./estimate";

export function startingCost(service: EstimateService, rules: PricingRule[]): string | null {
  const estimate = estimateRun(rules, { service, count: 1, newCollection: false, newWallets: 0 });
  return estimate ? `From ${costLabel(estimate.total)}` : null;
}
