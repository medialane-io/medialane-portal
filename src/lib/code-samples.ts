import type { Sample } from "@/components/site/code-sample";

export const LIST_COLLECTIONS: Sample[] = [
  {
    label: "curl",
    code: `curl "https://api.medialane.io/v1/collections?limit=3" \\
  -H "x-api-key: YOUR_API_KEY"`,
  },
  {
    label: "TypeScript",
    code: `import { MedialaneClient } from "@medialane/sdk/starknet";

const medialane = new MedialaneClient({
  backendUrl: "https://api.medialane.io",
  apiKey: process.env.MEDIALANE_API_KEY,
});

const { data } = await medialane.api.collections.list({ limit: 3 });`,
  },
];

export const READ_ASSET: Sample[] = [
  {
    label: "curl",
    code: `curl "https://api.medialane.io/v1/tokens/0x0024b147ebea6d7b195c133edb6967b1d5708e53149db1bc027d05bb837205cf/5" \\
  -H "x-api-key: YOUR_API_KEY"`,
  },
  {
    label: "TypeScript",
    code: `import { MedialaneClient } from "@medialane/sdk/starknet";

const medialane = new MedialaneClient({
  backendUrl: "https://api.medialane.io",
  apiKey: process.env.MEDIALANE_API_KEY,
});

const asset = await medialane.api.tokens.get(
  "0x0024b147ebea6d7b195c133edb6967b1d5708e53149db1bc027d05bb837205cf",
  "5",
);`,
  },
  {
    label: "Response",
    code: `{
  "data": {
    "tokenId": "5",
    "metadata": {
      "name": "NY #5",
      "attributes": [
        { "trait_type": "License", "value": "CC BY-SA" },
        { "trait_type": "AI Policy", "value": "Allowed" }
      ]
    }
  }
}`,
  },
];

export const CREATE_LISTING: Sample[] = [
  {
    label: "TypeScript",
    code: `import { executeIntent } from "@medialane/sdk/starknet";

const intent = await medialane.api.intents.create("listing", {
  offerer: account.address,
  nftContract: "0x...",
  tokenId: "42",
  currency: "0x033068f6539f8e6e6b131e6b2b814e6c34a5224bc66947c47dab9dfee93b35fb", // USDC
  price: "1000000", // 1 USDC
  endTime: Math.floor(Date.now() / 1000) + 86400 * 30,
});

const { txHash } = await executeIntent(signer, medialane, intent);`,
  },
  {
    label: "Signer",
    code: `import { stark } from "starknet";

const signer = {
  address: account.address,
  signTypedData: async (data) =>
    stark.formatSignature(await account.signMessage(data)),
  execute: async (calls) => ({
    txHash: (await account.execute(calls)).transaction_hash,
  }),
};`,
  },
];

export const AGENT_PRICES: Sample[] = [
  { label: "Request", code: "curl https://api.medialane.io/.well-known/x402" },
  {
    label: "Response",
    code: `{
  "x402Version": 1,
  "schemes": ["starknet-transfer"],
  "network": "starknet",
  "asset": "0x033068f6...",
  "payTo": "0x064c5174...",
  "creditsPerUsdc": 100,
  "pricing": { "default": 1, "rules": [...] }
}`,
  },
];

export const AGENT_CALL: Sample[] = [
  {
    label: "Request",
    code: `curl https://api.medialane.io/v1/orders \\
  -H "x-api-key: YOUR_API_KEY"`,
  },
  {
    label: "Response without credits",
    code: `HTTP/1.1 402 Payment Required
X-Credits-Remaining: 0

{
  "x402Version": 1,
  "accepts": [{
    "scheme": "starknet-transfer",
    "network": "starknet",
    "asset": "0x033068f6...",
    "maxAmountRequired": "10000",
    "payTo": "0x064c5174...",
    "nonce": "...",
    "resource": "/v1/orders"
  }]
}`,
  },
];

export const AGENT_PAYMENT: Sample[] = [
  {
    label: "TypeScript",
    code: `const { accepts } = await reply.json();
const [price] = accepts;

const txHash = await sendUsdc(price.payTo, 1_000_000n); // 1 USDC, 100 credits

const payment = Buffer.from(
  JSON.stringify({
    scheme: price.scheme,
    network: price.network,
    txHash,
    nonce: price.nonce,
  }),
).toString("base64");

await fetch("https://api.medialane.io/v1/orders", {
  headers: {
    "x-api-key": process.env.MEDIALANE_API_KEY,
    "x-payment": payment,
  },
});`,
  },
];
