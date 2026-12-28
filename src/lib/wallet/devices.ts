import { mediaWallet } from "./client";

export const isOwnerOf = (accountAddress: string, devicePubkey: string) =>
  mediaWallet.isOwnerOf(accountAddress, devicePubkey);
