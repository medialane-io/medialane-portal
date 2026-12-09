import { createImageProxyHandler } from "@medialane/sdk/server";
import { unstable_cache } from "next/cache";

export const runtime = "nodejs";

const handler = createImageProxyHandler();

const YEAR = 60 * 60 * 24 * 365;

/** An IPFS address names its content, so the image behind it never changes. */
const isIpfs = (url: string) => /\/ipfs\/[a-z0-9]{20,}/i.test(url);

class ProxyFailed extends Error {
  constructor(readonly response: Response) {
    super(`Image proxy returned ${response.status}`);
  }
}

/**
 * The guarded proxy result for an IPFS image, kept in the data cache. On Vercel that cache
 * survives deploys, so only the first request ever waits for the IPFS gateway.
 */
const cachedIpfsImage = unstable_cache(
  async (url: string) => {
    const response = await handler(new Request(`https://portal.local/api/img?url=${encodeURIComponent(url)}`));
    if (!response.ok) throw new ProxyFailed(response);
    return { type: response.headers.get("content-type") ?? "", body: Buffer.from(await response.arrayBuffer()).toString("base64") };
  },
  ["ipfs-image"],
  { revalidate: YEAR },
);

export async function GET(req: Request) {
  const url = new URL(req.url).searchParams.get("url");
  if (!url || !isIpfs(url)) return handler(req);
  try {
    const { type, body } = await cachedIpfsImage(url);
    return new Response(Buffer.from(body, "base64"), {
      headers: {
        "Content-Type": type,
        "X-Content-Type-Options": "nosniff",
        "Content-Security-Policy": "default-src 'none'; img-src 'self' data:; style-src 'unsafe-inline'; sandbox",
        "Cache-Control": `public, max-age=${YEAR}, immutable`,
        "Access-Control-Allow-Origin": "*",
      },
    });
  } catch (error) {
    if (error instanceof ProxyFailed) return error.response;
    throw error;
  }
}
