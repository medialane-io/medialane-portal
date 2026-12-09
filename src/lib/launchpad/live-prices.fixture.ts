import type { PricingRule } from "@/lib/pricing-groups";

export const LIVE_PRICES: PricingRule[] = Object.entries({
  "intent:create-collection": 5,
  "intent:create-tier": 5,
  "intent:mint": 5,
  "issuance:emission": 5,
  "metadata:upload-file": 2,
  "metadata:upload-json": 2,
  "wallet:deploy": 5,
  "paymaster:deploy-build": 5,
  "paymaster:deploy-execute": 5,
  "paymaster:invoke-build": 1,
  "paymaster:invoke-execute": 2,
}).map(([actionKey, credits]) => ({ actionKey, credits, chain: "ALL", service: "ALL" }));
