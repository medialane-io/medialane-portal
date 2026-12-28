import { passkeyOwner } from "./client";

export { PasskeyCancelledError } from "@medialane/sdk/starknet";
export type { SealedOwner } from "@medialane/sdk/starknet";

export const createOwnerKey = () => passkeyOwner.createOwnerKey();
