"use client";

import { RecoverySettingsPage } from "@medialane/ui";
import { SettingsGate } from "@/components/settings/settings-gate";
import { appWallet } from "@/lib/wallet/client";

export default function RecoveryPage() {
  return <RecoverySettingsPage wallet={appWallet} gate={SettingsGate} />;
}
