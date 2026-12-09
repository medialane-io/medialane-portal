const ASSET_LINK = /^(?:https?:\/\/)?(?:www\.)?medialane\.io\/asset\/starknet\/(0x[0-9a-f]{1,64})\/(\d{1,78})\/?(?:[?#].*)?$/i;

export function parseAssetLink(text: string): { contract: string; tokenId: string } | null {
  const match = ASSET_LINK.exec(text.trim());
  return match ? { contract: match[1]!.toLowerCase(), tokenId: match[2]! } : null;
}
