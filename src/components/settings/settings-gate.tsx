"use client";

import Link from "next/link";
import type { ReactNode } from "react";
import { Button } from "@medialane/ui/button";
import { MissingKeyNotice, useMissingKey } from "@/components/wallet/missing-key-notice";
import { useWalletNativeSession } from "@/hooks/use-wallet-native-session";

export function SettingsGate({ children }: { children: ReactNode }) {
  const { hasWallet } = useWalletNativeSession();
  const missingKey = useMissingKey();
  if (hasWallet) return <>{children}</>;
  return (
    <main className="container mx-auto max-w-2xl px-4 py-24 text-center">
      <h1 className="text-2xl font-bold tracking-tight">Settings</h1>
      <p className="mt-3 text-sm text-muted-foreground">
        Sign in to manage your account, your devices and how you recover them.
      </p>
      {missingKey ? (
        <MissingKeyNotice returnTo="/settings" />
      ) : (
        <Button asChild className="mt-5">
          <Link href="/connect?redirect_url=/settings">Sign in</Link>
        </Button>
      )}
    </main>
  );
}
