"use client";

import { useRouter, usePathname } from "next/navigation";
import { useWalletAdapter, type MedialaneApp } from "@medialane/ui";
import { appWallet } from "@/lib/wallet/client";

export function useAppAdapter(): MedialaneApp {
  const wallet = useWalletAdapter(appWallet);
  const router = useRouter();
  const pathname = usePathname();
  return {
    ...wallet,
    onRequireWallet: () => router.push(`/connect?redirect_url=${encodeURIComponent(pathname)}`),
    connectLabel: "Connect with email",
  };
}
