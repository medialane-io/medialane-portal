import { MAX_RUN_SIZE, assetsFor } from "./estimate";

const lengthOf = (list: unknown): number => (Array.isArray(list) ? list.length : 0);

export function runSize(spec: unknown): number {
  const { items, guests } = (spec ?? {}) as { items?: unknown; guests?: unknown };
  return Array.isArray(items) ? assetsFor(items.length, lengthOf(guests)) : lengthOf(guests);
}

export function runSizeProblem(items: number, recipients: number): string | null {
  const assets = assetsFor(items, recipients);
  return assets > MAX_RUN_SIZE ? `A service can create up to ${MAX_RUN_SIZE} assets. This one would create ${assets.toLocaleString("en-US")}.` : null;
}
