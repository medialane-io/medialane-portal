import type { LocalKeys } from "@/lib/onboarding/decisions";
import { isOwnerOf } from "./devices";
import { loadPendingWalletAddress, loadSealedOwner } from "./store";

export async function loadLocalKeys(): Promise<LocalKeys> {
  const sealed = loadSealedOwner();
  const pendingAddress = loadPendingWalletAddress();
  if (!sealed) return { owner: null, pendingAddress };
  // Only a definite answer from the chain counts against the key; a failed check does not.
  const onWallet = await isOwnerOf(sealed.address, sealed.ownerPubKey).catch(() => true);
  return { owner: { address: sealed.address, onWallet }, pendingAddress };
}
