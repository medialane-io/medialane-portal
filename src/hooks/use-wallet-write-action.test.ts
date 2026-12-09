import { afterAll, expect, mock, test } from "bun:test";
import { act, renderHook } from "@testing-library/react";

const real = {
  native: { ...(await import("./use-wallet-native-session")) },
  session: { ...(await import("@/hooks/use-session")) },
};

let session: { walletAddress: string } | null = null;
mock.module("./use-wallet-native-session", () => ({ ...real.native, useWalletNativeSession: () => ({ hasWallet: false, signer: null }) }));
mock.module("@/hooks/use-session", () => ({ ...real.session, useSession: () => ({ session, isLoading: false }) }));

const { useWalletWriteAction } = await import("./use-wallet-write-action");

afterAll(() => {
  mock.module("./use-wallet-native-session", () => real.native);
  mock.module("@/hooks/use-session", () => real.session);
});

test("asks to approve the device when the account's session arrives after the page loads", async () => {
  const { result, rerender } = renderHook(() => useWalletWriteAction());
  session = { walletAddress: "0x1" };
  rerender();
  await act(() => result.current.run(async () => undefined));
  expect(result.current.needsDeviceApproval).toBe(true);
});
