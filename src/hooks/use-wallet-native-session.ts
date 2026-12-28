"use client";

import { useWalletSession } from "@medialane/ui";
import { appWallet } from "@/lib/wallet/client";

export const useWalletNativeSession = () => useWalletSession(appWallet);
