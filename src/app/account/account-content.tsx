"use client";

import Link from "next/link";
import { useEffect } from "react";
import { usePortalSession } from "@/hooks/use-portal-account";
import { ApiKeys } from "./api-keys";
import { HowItWorks } from "./how-it-works";
import { AddCredits } from "@/components/funding/add-credits";
import { Button } from "@medialane/ui/button";
import { RunsList } from "@/components/launchpad/runs-list";
import { SecuritySummary } from "@/components/settings/security-summary";
import { MissingKeyNotice, useMissingKey } from "@/components/wallet/missing-key-notice";

const CREDITS_PER_USDC = 100;

function usd(credits: number): string {
  const amount = credits / CREDITS_PER_USDC;
  if (amount === 0) return "$0";
  if (amount < 0.01) return "under $0.01";
  return `$${amount.toFixed(2)}`;
}

export function AccountContent() {
  const { signedIn, account, ready, hasWallet, error, refresh: refreshAccount } = usePortalSession();
  const missingKey = useMissingKey();

  useEffect(() => {
    if (!signedIn || !window.location.hash) return;
    document.getElementById(window.location.hash.slice(1))?.scrollIntoView();
  }, [signedIn]);

  if (!ready) return null;

  if (!signedIn && hasWallet) {
    if (!error) return null;
    return (
      <main className="container mx-auto max-w-2xl px-4 py-24 text-center">
        <h1 className="text-2xl font-bold tracking-tight">Account</h1>
        <p className="mt-3 text-sm text-muted-foreground">Couldn&apos;t load your account.</p>
        <Button className="mt-5" onClick={() => refreshAccount()}>
          Retry
        </Button>
      </main>
    );
  }

  if (!signedIn) {
    return (
      <main className="container mx-auto max-w-2xl space-y-8 px-4 py-24">
        <header className="space-y-2">
          <h1 className="text-3xl font-bold tracking-tight">Account</h1>
          <p className="text-muted-foreground">Sign in to see your credits, your API key and your Launchpad runs.</p>
        </header>
        <HowItWorks />
        {missingKey ? (
          <MissingKeyNotice returnTo="/account" />
        ) : (
          <Button asChild size="lg">
            <Link href="/connect?redirect_url=%2Faccount">Sign in</Link>
          </Button>
        )}
      </main>
    );
  }

  return (
    <main className="container mx-auto max-w-3xl space-y-10 px-4 pb-16 pt-24">
      <header className="space-y-2">
        <h1 className="text-3xl font-bold tracking-tight">Account</h1>
        <p className="text-muted-foreground">Your credits, API key and Launchpad runs.</p>
        <nav aria-label="Next steps" className="flex flex-wrap gap-x-6 gap-y-2 pt-2 text-sm font-medium">
          <Link href="/launchpad" className="underline underline-offset-4">
            Start a run
          </Link>
          <Link href="/developers" className="underline underline-offset-4">
            Make your first API call
          </Link>
        </nav>
      </header>

      <RunsList />

      <HowItWorks />

      <ApiKeys />

      <section className="rounded-2xl border border-border/60 bg-card p-6">
        <p className="text-sm text-muted-foreground">Credits</p>
        <p className="mt-1 text-4xl font-bold tabular-nums">
          {account ? account.creditBalance.toLocaleString() : "—"}
        </p>
        <p className="mt-1 text-sm text-muted-foreground">
          {account ? usd(account.creditBalance) : "Loading"}
        </p>
        <p className="mt-3 text-sm text-muted-foreground">
          Credits pay for Launchpad runs and for the requests your key makes.
        </p>
      </section>

      <SecuritySummary />

      <AddCredits balance={account?.creditBalance} onCredited={() => refreshAccount()} />
    </main>
  );
}
