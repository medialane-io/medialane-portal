import { afterEach, beforeEach, expect, mock, test } from "bun:test";
import { cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import * as starknet from "@medialane/sdk/starknet";

const sealImportedOwnerKey = mock(async (key: { walletAddress: string }) => ({ address: key.walletAddress, ownerPubKey: "0x2" }));
const real = { passkey: await import("@/lib/wallet/passkey"), devices: await import("@/lib/wallet/devices") };
mock.module("@/lib/wallet/passkey", () => ({ ...real.passkey, sealImportedOwnerKey }));
mock.module("@/lib/wallet/devices", () => ({ ...real.devices, isOwnerOf: async () => true }));

const { ownerStore } = await import("@/lib/wallet/client");
const { RecoveryKeyRestore } = await import("./recovery-key-restore");

const { privateKeyHex } = starknet.generateStarkKeyPair();
const MINE = "0x01575d29b83d7828cd1d833ef785083b809adeb187b6ac14aab21db568f2bf02";
const OTHER = "0x0357ed13ab10a0d05e9d53a1d9dfd8ab1d0b1c4e0f2b5cf0f0ab0a5a6f5f6f7e";
const keyFor = (walletAddress: string) => starknet.encodeRecoveryKey({ walletAddress, privateKey: privateKeyHex });
const saved = { address: MINE, ownerPubKey: "0x1" };

let restored = 0;
const show = (wallet: string | null) => {
  render(<RecoveryKeyRestore wallet={wallet} onRestored={() => restored++} />);
  return {
    paste: (key: string) => fireEvent.change(screen.getByPlaceholderText(/medialane-recovery/), { target: { value: key } }),
    button: () => screen.getByRole("button", { name: "Restore account" }) as HTMLButtonElement,
  };
};

beforeEach(() => {
  restored = 0;
  sealImportedOwnerKey.mockClear();
  ownerStore.save(saved as never);
});
afterEach(() => {
  cleanup();
  localStorage.clear();
});

test("a key for another wallet is refused and the key on this device stays", () => {
  const { paste, button } = show(MINE);
  paste(keyFor(OTHER));
  screen.getByText("This key is for a different wallet.");
  expect(button().disabled).toBe(true);
  fireEvent.click(button());
  expect(sealImportedOwnerKey).not.toHaveBeenCalled();
  expect(ownerStore.load()).toEqual(saved as never);
  expect(restored).toBe(0);
});

test("the account's own key is restored, however its address is written", async () => {
  const { paste, button } = show(MINE.replace("0x0", "0x").toUpperCase().replace("0X", "0x"));
  paste(keyFor(MINE));
  expect(screen.queryByText("This key is for a different wallet.")).toBeNull();
  fireEvent.click(button());
  await waitFor(() => expect(restored).toBe(1));
  expect(ownerStore.load()).toEqual({ address: MINE, ownerPubKey: "0x2" } as never);
});

test("without a known wallet nothing can be restored", () => {
  const { paste, button } = show(null);
  paste(keyFor(MINE));
  expect(button().disabled).toBe(true);
});
