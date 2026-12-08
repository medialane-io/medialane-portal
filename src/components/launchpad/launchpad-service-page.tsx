import { Suspense, type ReactNode } from "react";
import type { LAUNCHPAD_ABOUT } from "@/lib/launchpad/about";
import { livePricing } from "@/lib/live-data";
import { LaunchpadGate } from "./launchpad-gate";
import { LaunchpadIntro } from "./launchpad-intro";

export async function LaunchpadServicePage({ about, children }: { about: keyof typeof LAUNCHPAD_ABOUT; children: ReactNode }) {
  const rules = (await livePricing())?.pricing.rules ?? [];
  return (
    <Suspense fallback={<LaunchpadIntro about={about} rules={rules} />}>
      <LaunchpadGate about={about} rules={rules}>
        {children}
      </LaunchpadGate>
    </Suspense>
  );
}
