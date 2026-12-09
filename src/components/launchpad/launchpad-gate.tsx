"use client";

import type { ComponentProps, ReactNode } from "react";
import { useSearchParams } from "next/navigation";
import { useWalletNativeSession } from "@/hooks/use-wallet-native-session";
import { LAUNCHPAD_ABOUT } from "@/lib/launchpad/about";
import { LaunchpadIntro } from "./launchpad-intro";

export function LaunchpadGate({ about, rules, children }: Omit<ComponentProps<typeof LaunchpadIntro>, "returnTo"> & { children: ReactNode }) {
  const run = useSearchParams().get("run");
  const { hasWallet } = useWalletNativeSession();
  if (hasWallet) return children;

  const { href } = LAUNCHPAD_ABOUT[about].service;
  return <LaunchpadIntro about={about} rules={rules} returnTo={run ? `${href}?run=${encodeURIComponent(run)}` : href} />;
}
