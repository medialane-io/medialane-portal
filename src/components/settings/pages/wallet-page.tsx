"use client";

import { WalletSettingsPage, useWalletSecurity } from "@medialane/ui";
import { SettingsGate } from "@/components/settings/settings-gate";
import { useWalletNativeSession } from "@/hooks/use-wallet-native-session";
import { EXPLORER_URL } from "@/lib/constants";
import { mediaWallet } from "@/lib/wallet/client";
import { unlockOwnerKey } from "@/lib/wallet/passkey";
import { loadSealedOwner } from "@/lib/wallet/store";

export default function WalletPage() {
  const { address, isDeployed } = useWalletNativeSession();
  const security = useWalletSecurity(address, mediaWallet);
  return (
    <SettingsGate>
      <WalletSettingsPage
        address={address}
        isDeployed={isDeployed}
        explorerUrl={EXPLORER_URL}
        security={security}
        loadSealed={loadSealedOwner}
        unlock={unlockOwnerKey}
      />
    </SettingsGate>
  );
}
