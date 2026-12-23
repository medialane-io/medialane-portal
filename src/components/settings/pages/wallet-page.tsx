"use client";

import { MediaWalletActions, MediaWalletFeatures, MediaWalletHero } from "@medialane/ui";
import { SettingsGate, SettingsShowcase } from "@/components/settings/settings-shell";
import { useSecurityStatus } from "@/hooks/use-security-status";
import { useWalletNativeSession } from "@/hooks/use-wallet-native-session";
import { EXPLORER_URL } from "@/lib/constants";

export default function WalletSettingsPage() {
  const { address, isDeployed } = useWalletNativeSession();
  const { devices, recovery } = useSecurityStatus(address);

  return (
    <SettingsGate>
      <SettingsShowcase>
        <MediaWalletHero address={address} isDeployed={isDeployed} explorerUrl={EXPLORER_URL} />
        <MediaWalletFeatures />
        <MediaWalletActions devices={devices} recoveryReady={recovery === "unknown" ? null : recovery === "ready"} />
      </SettingsShowcase>
    </SettingsGate>
  );
}
