import { expect, test } from "bun:test";
import { parseAssetLink } from "./asset-link";
import { EXAMPLE_ASSET } from "./example-asset";

const contract = "0x0024b147ebea6d7b195c133edb6967b1d5708e53149db1bc027d05bb837205cf";

test("reads the contract and id from an asset link", () => {
  const path = `medialane.io/asset/starknet/${contract}/5`;
  for (const link of [EXAMPLE_ASSET.href, path, `www.${path}`, `  https://${path}/ `, `https://${path}?tab=offers#top`, `http://${path}`]) {
    expect(parseAssetLink(link), link).toEqual({ contract, tokenId: "5" });
  }
});

test("refuses anything else", () => {
  for (const link of [
    "",
    "NY #5",
    `https://example.com/asset/starknet/${contract}/5`,
    `https://medialane.io.example.com/asset/starknet/${contract}/5`,
    `https://medialane.io/collections/starknet/${contract}`,
    `https://medialane.io/asset/starknet/${contract}`,
    `https://medialane.io/asset/starknet/${contract}/5/more`,
    "https://medialane.io/asset/starknet/0xzz/5",
    `https://medialane.io/asset/starknet/${contract}/five`,
    `https://medialane.io/asset/starknet/${contract}/${"9".repeat(79)}`,
  ]) {
    expect(parseAssetLink(link), link).toBeNull();
  }
});
