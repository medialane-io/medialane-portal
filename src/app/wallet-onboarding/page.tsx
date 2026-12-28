"use client";

import { FinishAccount } from "@medialane/ui";
import { appWallet } from "@/lib/wallet/client";

export default function WalletOnboardingPage() {
  return <FinishAccount wallet={appWallet} home="/account" />;
}
