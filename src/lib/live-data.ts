import { unstable_cache } from "next/cache";
import { MedialaneApiError, assetHref, collectionHref, type Chain } from "@medialane/sdk";
import { ipfsToHttp } from "@medialane/ui/utils/ipfs";
import { IPFS_GATEWAY, MEDIALANE_BACKEND_URL } from "@/lib/constants";
import { getMedialaneClient } from "@/lib/medialane-client";
import type { MdlnTier } from "@/lib/mdln-tiers";
import type { PricingRule } from "@/lib/pricing-groups";
import { CONSUMER_APP_URL } from "@/lib/site";

const REVALIDATE_SECONDS = 300;
const TIMEOUT_MS = 5_000;
const FEATURED_LIMIT = 50;
const IMAGE_WIDTH = 800;

export interface PricingResponse {
  creditsPerUsdc: number;
  mdln?: { tiers: MdlnTier[] };
  pricing: { default: number; rules: PricingRule[] };
}

export interface LiveFigures {
  collections: number;
  assets: number;
}

export interface LiveCollection {
  name: string;
  image: string;
  items: number;
  href: string;
}

export interface AssetRecord {
  name: string;
  description: string | null;
  image: string | null;
  terms: { label: string; value: string }[];
  href: string;
}

const TERMS = [
  { trait: "License", label: "License" },
  { trait: "Commercial Use", label: "Commercial use" },
  { trait: "Derivatives", label: "Derivatives" },
  { trait: "Attribution", label: "Attribution" },
  { trait: "Territory", label: "Territory" },
  { trait: "AI Policy", label: "AI policy" },
];

function cachedImage(uri: string | null | undefined): string | null {
  const url = ipfsToHttp(uri, { gateway: IPFS_GATEWAY ?? undefined, width: IMAGE_WIDTH });
  return url.startsWith("https://") ? `/api/img?url=${encodeURIComponent(url)}` : null;
}

function inTime<T>(request: Promise<T>): Promise<T> {
  let timer: ReturnType<typeof setTimeout>;
  const late = new Promise<never>((_, reject) => {
    timer = setTimeout(() => reject(new Error("The API took too long to answer")), TIMEOUT_MS);
  });
  return Promise.race([request, late]).finally(() => clearTimeout(timer));
}

function live<T, F>(name: string, read: () => Promise<T>, otherwise: F): () => Promise<T | F> {
  const cached = unstable_cache(() => inTime(read()), [`live-${name}`], { revalidate: REVALIDATE_SECONDS });
  return () => cached().catch(() => otherwise);
}

export const livePricing = live("pricing", (): Promise<PricingResponse> => getMedialaneClient().api.portal.pricing(), null);

export const liveFigures = live(
  "figures",
  async (): Promise<LiveFigures> => {
    const { collections, tokens } = await getMedialaneClient().api.platform.stats();
    return { collections, assets: tokens };
  },
  null,
);

const featuredCollections = live(
  "collections",
  async (): Promise<LiveCollection[]> => {
    const { data } = await getMedialaneClient().api.collections.list({ isFeatured: true, page: 1, limit: FEATURED_LIMIT });
    return data.flatMap((collection) => {
      const image = cachedImage(collection.image);
      if (!image || !collection.name) return [];
      return [
        {
          name: collection.name,
          image,
          items: collection.totalSupply ?? 0,
          href: `${CONSUMER_APP_URL}${collectionHref(collection.chain as Chain, collection.contractAddress)}`,
        },
      ];
    });
  },
  [],
);

export const liveCollections = async (limit: number): Promise<LiveCollection[]> => (await featuredCollections()).slice(0, limit);

const shortAddress = (value: string) => (/^0x[0-9a-f]{12,}$/i.test(value) ? `${value.slice(0, 6)}...${value.slice(-4)}` : value);

const cachedAsset = unstable_cache(
  async (contract: string, tokenId: string): Promise<AssetRecord> => {
    const token = await inTime(getMedialaneClient().api.tokens.get(contract, tokenId));
    const traits = new Map((token.metadata?.attributes ?? []).map((attribute) => [attribute.trait_type, String(attribute.value)]));
    const creator = traits.get("Creator");
    return {
      name: token.metadata?.name || `Asset ${tokenId}`,
      description: token.metadata?.description || null,
      image: cachedImage(token.metadata?.image),
      terms: [
        { label: "Created with", value: token.service?.startsWith("external-") ? "Another platform" : "Medialane" },
        ...(creator ? [{ label: "Creator", value: shortAddress(creator) }] : []),
        ...TERMS.flatMap(({ trait, label }) => {
          const value = traits.get(trait);
          return value ? [{ label, value }] : [];
        }),
      ],
      href: `${CONSUMER_APP_URL}${assetHref("STARKNET", contract, tokenId)}`,
    };
  },
  ["live-asset"],
  { revalidate: REVALIDATE_SECONDS },
);

export const assetRecord = (contract: string, tokenId: string): Promise<AssetRecord | "missing" | "unavailable"> =>
  cachedAsset(contract, tokenId).catch((error) => (error instanceof MedialaneApiError && error.status === 404 ? "missing" : "unavailable"));

export const apiStatus = live(
  "status",
  async (): Promise<"ok" | "down"> => {
    const response = await fetch(`${MEDIALANE_BACKEND_URL}/health`, { cache: "no-store" });
    const { status } = (await response.json()) as { status?: string };
    if (!response.ok || status !== "ok") throw new Error("The API is not healthy");
    return "ok";
  },
  "down",
);
