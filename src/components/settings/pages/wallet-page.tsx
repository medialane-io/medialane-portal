"use client";

import { WalletSettingsPage } from "@medialane/ui";
import { SettingsGate } from "@/components/settings/settings-gate";
import { EXPLORER_URL } from "@/lib/constants";
import { appWallet } from "@/lib/wallet/client";

export default function WalletPage() {
  return (
    <SettingsGate>
      <WalletSettingsPage wallet={appWallet} explorerUrl={EXPLORER_URL} />
    </SettingsGate>
  );
}
