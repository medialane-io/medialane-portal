"use client";

import { EmailSettingsPage } from "@medialane/ui";
import { SettingsGate } from "@/components/settings/settings-gate";
import { getMedialaneClient } from "@/lib/medialane-client";

const api = () => getMedialaneClient().api.account;

export default function EmailPage() {
  return (
    <SettingsGate>
      <EmailSettingsPage api={api} />
    </SettingsGate>
  );
}
