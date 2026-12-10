import { mediaWallet } from "./client";

export const getOwners = (address: string) => mediaWallet.getOwners(address);
export const isOwnerOf = (accountAddress: string, devicePubkey: string) =>
  mediaWallet.isOwnerOf(accountAddress, devicePubkey);
