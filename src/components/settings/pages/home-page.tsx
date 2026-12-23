"use client";

import { AccountSettingsRows, AccountStatus, SettingsPage, useWalletSecurity } from "@medialane/ui";
import { SettingsGate } from "@/components/settings/settings-gate";
import { useAccountEmail } from "@/hooks/use-account-email";
import { useWalletNativeSession } from "@/hooks/use-wallet-native-session";
import { mediaWallet } from "@/lib/wallet/client";

export default function SettingsHomePage() {
  const { address, isDeployed } = useWalletNativeSession();
  const { status: email } = useAccountEmail();
  const { devices, recovery } = useWalletSecurity(address, mediaWallet);

  return (
    <SettingsGate>
      <SettingsPage title="Settings" subtitle="The account, the devices that can sign for it, and how to recover it." back={false}>
        <AccountStatus address={address} email={email} walletDeployed={isDeployed} devices={devices} recovery={recovery} />
        <AccountSettingsRows email={email} walletDeployed={isDeployed} recovery={recovery} />
      </SettingsPage>
    </SettingsGate>
  );
}
