import type { SealedOwner } from "@medialane/sdk/starknet";
import { mediaWallet } from "./client";

export const GUARDIAN_RECOVERY_AVAILABLE = false;

export type { EscapeInfo } from "@medialane/sdk/starknet";

export const getGuardians = (address: string) => mediaWallet.getGuardians(address);
export const getEscape = (address: string) => mediaWallet.getEscape(address);
export const getEscapeSecurityPeriod = (address: string) => mediaWallet.getEscapeSecurityPeriod(address);
export const triggerEscapeOwner = (guardianSealed: SealedOwner, targetAddress: string, newOwnerPubkey: string) =>
  mediaWallet.triggerEscapeOwner(guardianSealed, targetAddress, newOwnerPubkey);
export const completeEscapeOwner = (guardianSealed: SealedOwner, targetAddress: string) =>
  mediaWallet.completeEscapeOwner(guardianSealed, targetAddress);
