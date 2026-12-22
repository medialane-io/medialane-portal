"use client";

import { useRouter } from "next/navigation";
import { MediaWalletIcon, NavWalletTrigger as SharedNavWalletTrigger } from "@medialane/ui";
import { useHasWallet } from "@/components/wallet/wallet-status";
import { useMediaWallet } from "@medialane/ui";

export function HeaderWalletTrigger() {
  const hasWallet = useHasWallet();
  const { open } = useMediaWallet();
  const router = useRouter();

  const handleClick = () => {
    if (!hasWallet) {
      router.push("/connect");
    } else {
      open();
    }
  };

  const icon = <MediaWalletIcon className="h-7 w-7" />;

  return (
    <SharedNavWalletTrigger
      connected={hasWallet}
      disconnectedIcon={icon}
      connectedIcon={icon}
      onClick={handleClick}
    />
  );
}
