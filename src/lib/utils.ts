import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { DEFAULT_GATEWAY, toDisplayUrlOrNull } from "@medialane/ui/utils/ipfs";
import { IPFS_GATEWAY } from "./constants";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

const displayOptions = { gateway: IPFS_GATEWAY ?? DEFAULT_GATEWAY };

export function resolveTokenImage(raw: string | null | undefined): string | null {
  return toDisplayUrlOrNull(raw, displayOptions);
}

