"use client";

import { DevicesSettingsPage } from "@medialane/ui";
import { SettingsGate } from "@/components/settings/settings-gate";
import { useWalletNativeSession } from "@/hooks/use-wallet-native-session";
import { mediaWallet } from "@/lib/wallet/client";
import { loadSealedOwner } from "@/lib/wallet/store";

export default function DevicesPage() {
  const { address } = useWalletNativeSession();
  return (
    <SettingsGate>
      <DevicesSettingsPage address={address} wallet={mediaWallet} loadSealed={loadSealedOwner} />
    </SettingsGate>
  );
}
