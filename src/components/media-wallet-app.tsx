"use client";

import { MediaWalletOverlay } from "@medialane/ui";
import { appWallet } from "@/lib/wallet/client";
import { resolveTokenImage } from "@/lib/utils";
import { EXPLORER_URL } from "@/lib/constants";

const EMAIL_BANNER = { href: "/settings/email", text: () => "Validate to access all the platform features" };

export function MediaWalletApp() {
  return (
    <MediaWalletOverlay
      wallet={appWallet}
      resolveImage={resolveTokenImage}
      explorerUrl={EXPLORER_URL}
      emailBanner={EMAIL_BANNER}
    />
  );
}
