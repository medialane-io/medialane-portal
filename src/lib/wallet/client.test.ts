import { test, expect } from "bun:test";
import { WALLET_IDENTITY, ownerStore, relyingPartyId } from "./client";

test("the production host keeps the value every existing portal passkey was registered with", () => {
  expect(relyingPartyId("portal.medialane.io")).toBe("portal.medialane.io");
});

test("non-production hosts keep their own, so local development and previews still work", () => {
  expect(relyingPartyId("localhost")).toBe("localhost");
  expect(relyingPartyId("medialane-portal-abc123.vercel.app")).toBe("medialane-portal-abc123.vercel.app");
});

test("a lookalike domain does not inherit the production id", () => {
  expect(relyingPartyId("portal.medialane.io.evil.com")).toBe("portal.medialane.io.evil.com");
});

test("the names existing wallets were saved and sealed with never change", () => {
  expect(WALLET_IDENTITY).toEqual({
    appName: "Medialane Portal",
    storeKey: "medialane-io.wallet.owner.v1",
    changeEvent: "mlio-wallet",
    prfSalt: "medialane://portal/owner-key/v1",
    hkdfInfo: "medialane-portal-owner-key",
  });
  const saved = { address: "0x1", ownerPubKey: "0x2" };
  localStorage.setItem("medialane-io.wallet.owner.v1", JSON.stringify(saved));
  expect(ownerStore.load()).toEqual(saved as never);
  localStorage.clear();
});
