"use client";

import { DevicesSection } from "@/components/settings/devices-section";
import { SettingsGate, SettingsPage } from "@/components/settings/settings-shell";
import { useWalletNativeSession } from "@/hooks/use-wallet-native-session";

export default function DevicesSettingsPage() {
  const { address } = useWalletNativeSession();

  return (
    <SettingsGate>
      <SettingsPage
        title="Devices"
        subtitle="Each device you approve can sign for this account. Keep at least two, so losing one never locks you out."
      >
        {address ? <DevicesSection walletAddress={address} /> : null}
      </SettingsPage>
    </SettingsGate>
  );
}
