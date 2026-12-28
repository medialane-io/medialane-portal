"use client";

import { useId, useState } from "react";
import { AtSign, Check, KeyRound, LifeBuoy, Loader2, Mail, Wallet, type LucideIcon } from "lucide-react";
import { Button } from "@medialane/ui/button";
import { useSession } from "@medialane/ui/utils/use-session";
import { RecoveryKeyRestore } from "@/components/wallet/recovery-key-restore";
import { useEmailRecovery } from "@/components/wallet/use-email-recovery";
import { SupportForm } from "./support-form";

function OptionButton({
  icon: Icon,
  title,
  description,
  primary,
  busy,
  disabled,
  onClick,
}: {
  icon: LucideIcon;
  title: string;
  description?: string;
  primary?: boolean;
  busy?: boolean;
  disabled?: boolean;
  onClick: () => void;
}) {
  const id = useId();
  return (
    <Button
      variant={primary ? "default" : "soft"}
      className="h-auto w-full items-start justify-start gap-3 whitespace-normal px-4 py-3 text-left"
      aria-labelledby={`${id}-title`}
      aria-describedby={description ? `${id}-description` : undefined}
      disabled={disabled}
      onClick={onClick}
    >
      <Icon className="mt-0.5 h-5 w-5 shrink-0" aria-hidden />
      <span className="flex flex-1 flex-col gap-0.5">
        <span id={`${id}-title`} className="text-sm font-medium">
          {title}
        </span>
        {description && (
          <span id={`${id}-description`} className="text-xs font-normal opacity-80">
            {description}
          </span>
        )}
      </span>
      {busy && <Loader2 className="mt-0.5 h-4 w-4 shrink-0 animate-spin" />}
    </Button>
  );
}

type View = "options" | "key" | "support" | "new-wallet";

export function NewBrowserWallet({
  onRecovered,
  onStartNew,
  onUseAnotherEmail,
}: {
  onRecovered: () => void;
  onStartNew: () => void;
  onUseAnotherEmail: () => void;
}) {
  const { session } = useSession();
  const recovery = useEmailRecovery(session?.walletAddress ?? undefined, onRecovered);
  const { status, mine, waitDays, busy, error } = recovery;
  const [view, setView] = useState<View>("options");
  const back = () => setView("options");

  if (status === undefined) {
    return (
      <div className="flex w-full items-center justify-center gap-2 py-2.5 text-sm text-muted-foreground">
        <Loader2 className="h-4 w-4 animate-spin" />
        Checking account…
      </div>
    );
  }

  if (view === "support") return <SupportForm onBack={back} />;

  if (view === "key") {
    return (
      <div className="w-full space-y-4">
        <RecoveryKeyRestore wallet={session?.walletAddress} onRestored={onRecovered} />
        <Button variant="ghost" className="w-full" onClick={back}>
          Back
        </Button>
      </div>
    );
  }

  if (view === "new-wallet") {
    return (
      <div className="w-full space-y-4">
        <div className="space-y-1">
          <p className="text-sm font-medium">Start a new wallet?</p>
          <p className="text-sm text-muted-foreground">Items in the current wallet stay there.</p>
        </div>
        <Button variant="soft" className="h-auto w-full whitespace-normal py-3" onClick={onStartNew}>
          Start a new wallet
        </Button>
        <Button variant="ghost" className="w-full" onClick={back}>
          Cancel
        </Button>
      </div>
    );
  }

  const linking = mine && status ? status : null;
  const linked = linking?.state === "ready";
  const readyOn = linking?.readyAt
    ? new Date(linking.readyAt * 1000).toLocaleDateString(undefined, { month: "short", day: "numeric" })
    : null;

  return (
    <div className="w-full space-y-4">
      {linking ? (
        <div className="space-y-1 rounded-xl border border-border px-4 py-3 text-sm">
          <p>
            <span className="font-medium">Linking by email</span>
            <span className="text-muted-foreground"> · {linked || !readyOn ? "ready" : `ready ${readyOn}`}</span>
          </p>
          {!linked && <p className="text-xs text-muted-foreground">We&apos;ll email you when this device is linked.</p>}
        </div>
      ) : (
        <p className="text-sm text-muted-foreground">Link this device to the account.</p>
      )}
      <div className="space-y-2.5">
        {linked ? (
          <OptionButton primary icon={Check} title="Continue" busy={busy} disabled={busy} onClick={recovery.finish} />
        ) : (
          <OptionButton
            primary
            icon={KeyRound}
            title="Use recovery key"
            description="Paste the saved recovery key. Opens the wallet here right away."
            disabled={busy}
            onClick={() => setView("key")}
          />
        )}
        {!linking && status?.enabled && (
          <OptionButton
            icon={Mail}
            title="Link by email"
            description={`Opens the wallet here after a ${waitDays}-day safety wait. An email confirms each step.`}
            busy={busy}
            disabled={busy}
            onClick={recovery.start}
          />
        )}
        {!linking && (
          <OptionButton
            icon={Wallet}
            title="Start a new wallet"
            description="A fresh, empty wallet. Items in the current wallet stay there."
            disabled={busy}
            onClick={() => setView("new-wallet")}
          />
        )}
        <OptionButton
          icon={AtSign}
          title="Use a different email"
          description="Sign in with another account."
          disabled={busy}
          onClick={onUseAnotherEmail}
        />
        <OptionButton
          icon={LifeBuoy}
          title="Contact support"
          description="Write to the team for help."
          disabled={busy}
          onClick={() => setView("support")}
        />
      </div>
      {error && <p className="text-sm text-destructive">{error}</p>}
    </div>
  );
}
