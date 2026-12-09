import { MedialaneApiError } from "@medialane/sdk";
import { afterAll, afterEach, beforeEach, describe, expect, mock, test } from "bun:test";

const real = {
  cache: { ...(await import("next/cache")) },
  client: { ...(await import("@/lib/medialane-client")) },
};

const stats = mock(async () => ({ collections: 267, tokens: 128755, markets: 195, sales: 125 }));

const get = mock<(contract: string, tokenId: string) => Promise<object>>(async () => ({}));

mock.module("next/cache", () => ({ ...real.cache, unstable_cache: (read: unknown) => read }));
mock.module("@/lib/medialane-client", () => ({ ...real.client, getMedialaneClient: () => ({ api: { platform: { stats }, tokens: { get } } }) }));

const { apiStatus, assetRecord, liveFigures } = await import("./live-data");

const realFetch = globalThis.fetch;
afterAll(() => {
  mock.module("next/cache", () => real.cache);
  mock.module("@/lib/medialane-client", () => real.client);
});
beforeEach(() => {
  stats.mockClear();
});
afterEach(() => {
  globalThis.fetch = realFetch;
});

const offline = async () => {
  throw new Error("offline");
};

describe("live figures", () => {
  test("count collections and assets", async () => {
    expect(await liveFigures()).toEqual({ collections: 267, assets: 128755 });
  });

  test("are left out when the API cannot be reached", async () => {
    stats.mockImplementationOnce(offline);
    expect(await liveFigures()).toBeNull();
  });
});

describe("the record of an asset", () => {
  const attributes = [
    { trait_type: "Creator", value: "0x4a96a8098b5cb82a61e9d493f59f1afb4063b8d6daee49ab002b57f0bbcdf37" },
    { trait_type: "AI Policy", value: "Allowed" },
    { trait_type: "License", value: "CC BY-SA" },
    { trait_type: "Commercial Use", value: "Yes" },
    { trait_type: "Derivatives", value: "Share-Alike" },
    { trait_type: "Attribution", value: "Required" },
    { trait_type: "Territory", value: "Worldwide" },
    { trait_type: "Mood", value: "Blue" },
  ];
  const token = (over: object = {}) => ({
    chain: "STARKNET",
    contractAddress: "0x1",
    tokenId: "5",
    service: "mip-erc721",
    metadata: { name: "NY #5", description: "New York, New York", image: "ipfs://bafy123", attributes },
    ...over,
  });

  test("has its name, image, origin and terms", async () => {
    get.mockImplementationOnce(async () => token());
    const record = await assetRecord("0x1", "5");
    expect(record).toMatchObject({
      name: "NY #5",
      description: "New York, New York",
      terms: [
        { label: "Created with", value: "Medialane" },
        { label: "Creator", value: "0x4a96...df37" },
        { label: "License", value: "CC BY-SA" },
        { label: "Commercial use", value: "Yes" },
        { label: "Derivatives", value: "Share-Alike" },
        { label: "Attribution", value: "Required" },
        { label: "Territory", value: "Worldwide" },
        { label: "AI policy", value: "Allowed" },
      ],
    });
    expect((record as { href: string }).href).toStartWith("https://medialane.io/asset/starknet/0x");
  });

  test("says when the asset was created elsewhere, and works without metadata", async () => {
    get.mockImplementationOnce(async () => token({ service: "external-erc721", metadata: null }));
    expect(await assetRecord("0x1", "5")).toMatchObject({ name: "Asset 5", image: null, terms: [{ label: "Created with", value: "Another platform" }] });
  });

  test("tells a missing asset from an API that cannot be reached", async () => {
    get.mockImplementationOnce(async () => {
      throw new MedialaneApiError(404, "Token not found");
    });
    expect(await assetRecord("0x1", "5")).toBe("missing");
    get.mockImplementationOnce(offline);
    expect(await assetRecord("0x1", "5")).toBe("unavailable");
  });
});

describe("the API status", () => {
  const answer = (body: object, status = 200) => {
    globalThis.fetch = mock(async () => Response.json(body, { status })) as unknown as typeof fetch;
  };

  test("is ok when the API says so", async () => {
    answer({ status: "ok" });
    expect(await apiStatus()).toBe("ok");
  });

  test("is down for any other answer, or none", async () => {
    answer({ status: "degraded" });
    expect(await apiStatus()).toBe("down");
    answer({ status: "ok" }, 503);
    expect(await apiStatus()).toBe("down");
    globalThis.fetch = mock(offline) as unknown as typeof fetch;
    expect(await apiStatus()).toBe("down");
  });
});
