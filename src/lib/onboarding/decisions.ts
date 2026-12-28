import { normalizeWalletAddress } from "@medialane/sdk/starknet";
import { z } from "zod";

export type AfterCode =
  | { type: "wallet-setup" }
  | { type: "finish" }
  | { type: "restore-key" };

export interface SessionWallet {
  walletAddress: string;
}

export const isEmailAddress = (value: string): boolean => z.email().safeParse(value).success;

const sameAddress = (a: string, b: string): boolean => normalizeWalletAddress(a) === normalizeWalletAddress(b);

export interface LocalKeys {
  owner: { address: string; onWallet: boolean } | null;
  pendingAddress: string | null;
}

export function afterCodeVerified(wallet: SessionWallet | null, { owner, pendingAddress }: LocalKeys): AfterCode {
  if (!wallet) return { type: "wallet-setup" };
  if (owner?.onWallet && sameAddress(owner.address, wallet.walletAddress)) return { type: "finish" };
  if (pendingAddress && sameAddress(pendingAddress, wallet.walletAddress)) return { type: "wallet-setup" };
  return { type: "restore-key" };
}
