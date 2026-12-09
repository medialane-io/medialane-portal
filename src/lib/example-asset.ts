import { CONSUMER_APP_URL } from "./site";

export const EXAMPLE_ASSET = {
  name: "NY #5",
  contract: "0x0024b147ebea6d7b195c133edb6967b1d5708e53149db1bc027d05bb837205cf",
  tokenId: "5",
  href: `${CONSUMER_APP_URL}/asset/starknet/0x0024b147ebea6d7b195c133edb6967b1d5708e53149db1bc027d05bb837205cf/5`,
  terms: [
    { label: "License", value: "Attribution ShareAlike" },
    { label: "Commercial use", value: "Yes" },
    { label: "Derivatives", value: "Share-Alike" },
    { label: "Attribution", value: "Required" },
    { label: "Territory", value: "Worldwide" },
    { label: "AI and data mining", value: "Allowed" },
  ],
};
