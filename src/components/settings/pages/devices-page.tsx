"use client";

import { DevicesSettingsPage } from "@medialane/ui";
import { SettingsGate } from "@/components/settings/settings-gate";
import { appWallet } from "@/lib/wallet/client";

export default function DevicesPage() {
  return (
    <SettingsGate>
      <DevicesSettingsPage wallet={appWallet} />
    </SettingsGate>
  );
}
