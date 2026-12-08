import { afterAll, afterEach, beforeEach, describe, expect, mock, test } from "bun:test";

const real = {
  cache: { ...(await import("next/cache")) },
  client: { ...(await import("@/lib/medialane-client")) },
};

const stats = mock(async () => ({ collections: 267, tokens: 128755, markets: 195, sales: 125 }));
const list = mock(async (_query: object): Promise<{ data: object[] }> => ({ data: [] }));

mock.module("next/cache", () => ({ ...real.cache, unstable_cache: (read: unknown) => read }));
mock.module("@/lib/medialane-client", () => ({ ...real.client, getMedialaneClient: () => ({ api: { platform: { stats }, collections: { list } } }) }));

const { apiStatus, liveCollections, liveFigures } = await import("./live-data");

const realFetch = globalThis.fetch;
afterAll(() => {
  mock.module("next/cache", () => real.cache);
  mock.module("@/lib/medialane-client", () => real.client);
});
beforeEach(() => {
  stats.mockClear();
  list.mockClear();
});
afterEach(() => {
  globalThis.fetch = realFetch;
});

const offline = async () => {
  throw new Error("offline");
};
const collection = (over: object) => ({ chain: "STARKNET", contractAddress: "0x1", name: "World Cup 2026", image: "https://x.example/a.png", totalSupply: 50, ...over });

describe("live figures", () => {
  test("count collections and assets", async () => {
    expect(await liveFigures()).toEqual({ collections: 267, assets: 128755 });
  });

  test("are left out when the API cannot be reached", async () => {
    stats.mockImplementationOnce(offline);
    expect(await liveFigures()).toBeNull();
  });
});

describe("live collections", () => {
  test("are the featured ones, linked to medialane.io", async () => {
    list.mockImplementationOnce(async () => ({ data: [collection({})] }));
    const [first] = await liveCollections(6);
    expect(list.mock.calls[0]![0]).toMatchObject({ isFeatured: true });
    expect(first).toMatchObject({ name: "World Cup 2026", image: "/api/img?url=https%3A%2F%2Fx.example%2Fa.png", items: 50 });
    expect(first!.href).toStartWith("https://medialane.io/collections/starknet/0x");
  });

  test("load IPFS images through the portal, where they are cached", async () => {
    list.mockImplementationOnce(async () => ({ data: [collection({ image: "ipfs://bafy123" })] }));
    const [first] = await liveCollections(6);
    const [path, url] = first!.image.split("?url=");
    expect(path).toBe("/api/img");
    expect(decodeURIComponent(url!)).toContain("/ipfs/bafy123?img-width=800");
  });

  test("need a name and an image, and stop at the limit", async () => {
    list.mockImplementationOnce(async () => ({
      data: [collection({ image: null }), collection({ image: "javascript:alert(1)" }), collection({ name: null }), collection({ name: "A" }), collection({ name: "B" }), collection({ name: "C" })],
    }));
    expect((await liveCollections(2)).map((c) => c.name)).toEqual(["A", "B"]);
  });

  test("are empty when the API cannot be reached", async () => {
    list.mockImplementationOnce(offline);
    expect(await liveCollections(6)).toEqual([]);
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
