"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { Button } from "@medialane/ui/button";
import { RecoveryKeyRestore } from "@medialane/ui";
import { appWallet } from "@/lib/wallet/client";
import { useSession } from "@medialane/ui/utils/use-session";

export default function RecoverPage() {
  const router = useRouter();
  const { session, isLoading } = useSession();

  return (
    <main className="mx-auto flex max-w-md flex-col gap-6 px-5 pb-32 pt-24">
      <div className="flex items-center gap-3">
        <Link href="/settings" className="text-sm text-muted-foreground hover:text-foreground">← Back</Link>
        <h1 className="text-2xl font-extrabold tracking-tight">Recover a wallet</h1>
      </div>

      {isLoading ? null : session?.walletAddress ? (
        <>
          <Link
            href="/link-device"
            className="rounded-2xl border border-border bg-card p-4 text-left transition-transform active:scale-[0.98]"
          >
            <p className="text-sm font-semibold">I still have another device</p>
            <p className="mt-1 text-xs text-muted-foreground">
              Approve this one from a phone or browser you already use.
            </p>
          </Link>
          <section className="flex flex-col gap-3 rounded-2xl border border-border bg-card p-4">
            <h2 className="text-sm font-semibold">I have my recovery key</h2>
            <RecoveryKeyRestore wallet={appWallet} onRestored={() => router.push("/account")} />
          </section>
        </>
      ) : (
        <div className="flex flex-col items-start gap-3">
          <p className="text-sm text-muted-foreground">Sign in first, so the key can be matched to your account.</p>
          <Button asChild>
            <Link href="/connect?redirect_url=/recover">Sign in</Link>
          </Button>
        </div>
      )}
    </main>
  );
}
