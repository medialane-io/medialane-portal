import { Suspense, type ReactNode } from "react";
import type { LAUNCHPAD_ABOUT } from "@/lib/launchpad/about";
import { LaunchpadGate } from "./launchpad-gate";
import { LaunchpadIntro } from "./launchpad-intro";

export function LaunchpadServicePage({ about, children }: { about: keyof typeof LAUNCHPAD_ABOUT; children: ReactNode }) {
  return (
    <Suspense fallback={<LaunchpadIntro about={about} />}>
      <LaunchpadGate about={about}>
        {children}
      </LaunchpadGate>
    </Suspense>
  );
}
