import { unstable_cache } from "next/cache";
import { getMedialaneClient } from "@/lib/medialane-client";
import type { MdlnTier } from "@/lib/mdln-tiers";
import type { PricingRule } from "@/lib/pricing-groups";

const REVALIDATE_SECONDS = 300;

export interface PricingResponse {
  creditsPerUsdc: number;
  mdln?: { tiers: MdlnTier[] };
  pricing: { default: number; rules: PricingRule[] };
}

const cachedPricing = unstable_cache((): Promise<PricingResponse> => getMedialaneClient().api.portal.pricing(), ["live-pricing"], { revalidate: REVALIDATE_SECONDS });

export const livePricing = (): Promise<PricingResponse | null> => cachedPricing().catch(() => null);
