"use client";

import { useEffect } from "react";
import { SelfFundConsentDialog } from "@medialane/ui";
import { useWalletNativeSession } from "@/hooks/use-wallet-native-session";
import { walletConsent } from "@/lib/wallet/client";
import { MediaWalletApp } from "@/components/media-wallet-app";
import { AppAdapter } from "./app-adapter";
import { OnboardingGate } from "./onboarding-gate";

/** Everything that needs the wallet code. Loaded only once a signed-in account has a wallet address. */
export default function WalletLayer({ onWalletChange }: { onWalletChange: (hasWallet: boolean) => void }) {
  const { hasWallet } = useWalletNativeSession();
  useEffect(() => onWalletChange(hasWallet), [hasWallet, onWalletChange]);
  return (
    <AppAdapter>
      <OnboardingGate />
      <MediaWalletApp />
      <SelfFundConsentDialog consent={walletConsent} />
    </AppAdapter>
  );
}
