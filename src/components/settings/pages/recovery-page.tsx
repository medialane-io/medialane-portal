"use client";

import Link from "next/link";
import { RecoverySettingsPage } from "@medialane/ui";
import { Button } from "@medialane/ui/button";
import { SettingsGate } from "@/components/settings/settings-gate";
import { useWalletNativeSession } from "@/hooks/use-wallet-native-session";
import { getMedialaneClient } from "@/lib/medialane-client";
import { mediaWallet } from "@/lib/wallet/client";
import { unlockOwnerKey } from "@/lib/wallet/passkey";
import { loadSealedOwner } from "@/lib/wallet/store";

const api = () => getMedialaneClient().api;

export default function RecoveryPage() {
  const { address } = useWalletNativeSession();
  return (
    <SettingsGate>
      <RecoverySettingsPage
        address={address}
        api={api}
        wallet={mediaWallet}
        loadSealed={loadSealedOwner}
        unlock={unlockOwnerKey}
        recoverWithKey={
          <Button asChild size="sm">
            <Link href="/recover">Enter recovery key</Link>
          </Button>
        }
      />
    </SettingsGate>
  );
}
