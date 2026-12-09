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
