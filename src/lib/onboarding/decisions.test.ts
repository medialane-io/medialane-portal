import { describe, expect, test } from "bun:test";
import { afterCodeVerified, isEmailAddress } from "./decisions";

const WALLET = "0x01575d29b83d7828cd1d833ef785083b809adeb187b6ac14aab21db568f2bf02";
const OTHER = "0x0222222222222222222222222222222222222222222222222222222222222222";

const key = (address: string | null, onWallet = true, pendingAddress: string | null = null) => ({
  owner: address ? { address, onWallet } : null,
  pendingAddress,
});

describe("after the login code is verified", () => {
  test("a new account has no wallet yet: create it", () => {
    expect(afterCodeVerified(null, key(null))).toEqual({ type: "wallet-setup" });
  });

  test("an account that exists but never got a wallet: create it, even if this device holds another key", () => {
    expect(afterCodeVerified(null, key(OTHER))).toEqual({ type: "wallet-setup" });
  });

  test("a returning user on the device that holds the key is finished", () => {
    expect(afterCodeVerified({ walletAddress: WALLET }, key(WALLET))).toEqual({ type: "finish" });
  });

  test("addresses match whatever their padding or case", () => {
    const padded = WALLET.replace("0x0", "0x").toUpperCase().replace("0X", "0x");
    expect(afterCodeVerified({ walletAddress: WALLET }, key(padded))).toEqual({ type: "finish" });
  });

  test("a returning user on a device with no key is shown the ways back in", () => {
    expect(afterCodeVerified({ walletAddress: WALLET }, key(null))).toEqual({ type: "restore-key" });
  });

  test("a device holding the key to a different wallet is shown the ways back in too", () => {
    expect(afterCodeVerified({ walletAddress: WALLET }, key(OTHER))).toEqual({ type: "restore-key" });
  });

  test("a key that is no longer on the wallet is shown the ways back in", () => {
    expect(afterCodeVerified({ walletAddress: WALLET }, key(WALLET, false))).toEqual({ type: "restore-key" });
  });

  test("a replacement wallet that was interrupted is finished, not recovered", () => {
    expect(afterCodeVerified({ walletAddress: WALLET }, key(OTHER, false, WALLET))).toEqual({ type: "wallet-setup" });
    expect(afterCodeVerified({ walletAddress: WALLET }, key(null, false, OTHER))).toEqual({ type: "restore-key" });
  });
});

describe("the email field", () => {
  test("accepts an address and refuses anything else", () => {
    expect(isEmailAddress("ana@company.com")).toBe(true);
    expect(isEmailAddress("ana.lima+news@studio.com.br")).toBe(true);
    expect(isEmailAddress("ana@company")).toBe(false);
    expect(isEmailAddress("ana company.com")).toBe(false);
    expect(isEmailAddress("")).toBe(false);
  });
});
