import { MEDIA_WALLET_ALLOW, extendAllow } from "@medialane/sdk";

const PORTAL_ROUTES: Record<string, RegExp[]> = {
  GET: [
    /^portal\/me$/,
    /^portal\/keys$/,
    /^portal\/credits\/history$/,
    /^portal\/funding\/methods$/,
    /^portal\/funding\/[^/]+$/,
    /^prices$/,
    /^pricing$/,
    /^collections$/,
    /^tokens\/owned\/[^/]+$/,
    /^activities\/[^/]+$/,
    /^portal\/runs$/,
    /^portal\/runs\/[^/]+$/,
    /^portal\/runs\/[^/]+\/batches\/[^/]+$/,
  ],

  POST: [
    /^rpc$/,
    /^intents\/(transfer-token|funding-transfer|wallet-manage)$/,
    /^auth\/siws\/nonce$/,
    /^users\/me$/,
    /^portal\/keys$/,
    /^portal\/funding$/,
    /^portal\/funding\/[^/]+\/(challenge|authorize|submit|cancel)$/,
    /^portal\/runs$/,
    /^portal\/runs\/[^/]+\/(cancel|checkout)$/,
    /^portal\/runs\/[^/]+\/files\/(upload-url|uploaded)$/,
    /^portal\/runs\/[^/]+\/items\/[^/]+\/metadata$/,
    /^portal\/runs\/[^/]+\/batches\/[^/]+\/(build|execute|confirm)$/,
    /^portal\/runs\/[^/]+\/collection\/(build|execute|confirm)$/,
    /^portal\/runs\/[^/]+\/(metadata|wallets|wallets\/(resolve|build))$/,
    /^portal\/runs\/[^/]+\/(certificate-metadata|(recipients|guests)(\/resolve)?)$/,
    /^portal\/runs\/[^/]+\/tier\/(build|execute|confirm)$/,
  ],

  PATCH: [/^portal\/runs\/[^/]+$/],

  DELETE: [/^portal\/keys\/[^/]+$/],
};

export const ALLOW = extendAllow(MEDIA_WALLET_ALLOW, PORTAL_ROUTES);

export function isPathAllowed(method: string, path: string): boolean {
  return (ALLOW[method.toUpperCase()] ?? []).some((re) => re.test(path));
}
