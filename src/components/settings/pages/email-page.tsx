"use client";

import { EmailSettingsPage } from "@medialane/ui";
import { SettingsGate } from "@/components/settings/settings-gate";
import { useAccountEmail } from "@/hooks/use-account-email";
import { getMedialaneClient } from "@/lib/medialane-client";

const codeApi = () => getMedialaneClient().api.account;

export default function EmailPage() {
  return (
    <SettingsGate>
      <EmailSettingsPage {...useAccountEmail()} codeApi={codeApi} />
    </SettingsGate>
  );
}
