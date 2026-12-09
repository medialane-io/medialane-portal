import { afterAll, beforeEach, expect, mock, test } from "bun:test";

const real = {
  cache: { ...(await import("next/cache")) },
  server: { ...(await import("@medialane/sdk/server")) },
};

const stored = new Map<string, unknown>();
const proxy = mock(async (req: Request) => {
  const url = new URL(req.url).searchParams.get("url") ?? "";
  if (url.includes("missing")) return Response.json({ error: "Upstream returned 404" }, { status: 404 });
  return new Response(new Uint8Array([1, 2, 3]), { headers: { "Content-Type": "image/webp", "Cache-Control": "public, max-age=86400" } });
});

mock.module("next/cache", () => ({
  ...real.cache,
  unstable_cache:
    <A extends string[], R>(read: (...args: A) => Promise<R>) =>
    async (...args: A) => {
      const key = args.join("|");
      if (!stored.has(key)) stored.set(key, await read(...args));
      return stored.get(key) as R;
    },
}));
mock.module("@medialane/sdk/server", () => ({ ...real.server, createImageProxyHandler: () => proxy }));

const { GET } = await import("./route");

afterAll(() => {
  mock.module("next/cache", () => real.cache);
  mock.module("@medialane/sdk/server", () => real.server);
});
beforeEach(() => {
  stored.clear();
  proxy.mockClear();
});

const request = (url: string) => new Request(`https://portal.medialane.io/api/img?url=${encodeURIComponent(url)}`);
const IPFS = "https://gateway.pinata.cloud/ipfs/bafybeiecfcep2f5fhleqbanlsh4u3feakr7myr2q3v64jmmntcnvlvyiqy?img-width=800";

test("an IPFS image is fetched once, then served from the cache for a year", async () => {
  const first = await GET(request(IPFS));
  const second = await GET(request(IPFS));
  expect(proxy).toHaveBeenCalledTimes(1);
  expect([...new Uint8Array(await second.arrayBuffer())]).toEqual([1, 2, 3]);
  expect(second.headers.get("content-type")).toBe("image/webp");
  expect(first.headers.get("cache-control")).toBe("public, max-age=31536000, immutable");
  expect(second.headers.get("x-content-type-options")).toBe("nosniff");
});

test("an image that is not on IPFS goes straight through the proxy", async () => {
  await GET(request("https://example.com/cover.webp"));
  await GET(request("https://example.com/cover.webp"));
  expect(proxy).toHaveBeenCalledTimes(2);
});

test("a failed IPFS image keeps its error and is tried again next time", async () => {
  const missing = "https://gateway.pinata.cloud/ipfs/bafymissing";
  expect((await GET(request(missing))).status).toBe(404);
  expect((await GET(request(missing))).status).toBe(404);
  expect(proxy).toHaveBeenCalledTimes(2);
});
