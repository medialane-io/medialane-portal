"use client";

import { describeError } from "@medialane/ui";
import { useState } from "react";
import { Loader2 } from "lucide-react";
import { Button } from "@medialane/ui/button";
import { Input } from "@medialane/ui/input";
import { sealImportedOwnerKey } from "@/lib/wallet/passkey";
import { saveSealedOwner, notifyWalletChange } from "@/lib/wallet/store";
import { isOwnerOf } from "@/lib/wallet/devices";
import { normalizeWalletAddress, parseRecoveryKey, InvalidRecoveryKeyError } from "@medialane/sdk/starknet";

interface RecoveryKeyRestoreProps {
  /** The signed-in account's wallet. Only its own key is accepted: saving another one would replace the key on this device. */
  wallet: string | null | undefined;
  onRestored: () => void;
}

export function RecoveryKeyRestore({ wallet, onRestored }: RecoveryKeyRestoreProps) {
  const [keyInput, setKeyInput] = useState("");
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState<string | null>(null);

  const preview = (() => {
    const trimmed = keyInput.trim();
    if (!trimmed) return null;
    try {
      return parseRecoveryKey(trimmed);
    } catch {
      return null;
    }
  })();

  const matches = !!preview && !!wallet && normalizeWalletAddress(preview.walletAddress) === normalizeWalletAddress(wallet);

  const restore = async () => {
    setBusy(true);
    setErr(null);
    try {
      const sealed = await sealImportedOwnerKey(parseRecoveryKey(keyInput));
      const owned = await isOwnerOf(sealed.address, sealed.ownerPubKey).catch(() => false);
      if (!owned) {
        setErr("Paste the full recovery key for this account.");
        setBusy(false);
        return;
      }
      saveSealedOwner(sealed);
      notifyWalletChange();
      onRestored();
    } catch (e) {
      setErr(e instanceof InvalidRecoveryKeyError ? "Paste the full medialane-recovery key." : describeError(e).message);
      setBusy(false);
    }
  };

  return (
    <div className="flex flex-col gap-4">
      <p className="text-sm text-muted-foreground leading-relaxed">Paste the recovery key from Settings.</p>
      <Input
        value={keyInput}
        onChange={(e) => setKeyInput(e.target.value)}
        placeholder="medialane-recovery:v1:…"
        autoComplete="off"
        spellCheck={false}
        className="font-mono text-xs"
      />
      {matches && (
        <p className="text-xs text-muted-foreground">
          This key restores account <span className="font-mono text-foreground break-all">{preview.walletAddress}</span>
        </p>
      )}
      {preview && wallet && !matches && (
        <p className="text-sm text-destructive">This key is for a different wallet.</p>
      )}
      {err && <p className="text-sm text-destructive">{err}</p>}
      <Button onClick={restore} disabled={busy || !matches}>
        {busy && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
        Restore account
      </Button>
    </div>
  );
}
