import { test, expect } from "bun:test";
import { isPathAllowed } from "./allowlist";

test("an account reaches its own balance, keys and history, and the legacy deposit nudge is gone", () => {
  expect(isPathAllowed("GET", "portal/me")).toBe(true);
  expect(isPathAllowed("GET", "portal/keys")).toBe(true);
  expect(isPathAllowed("GET", "portal/credits/history")).toBe(true);
  expect(isPathAllowed("GET", "portal/credits/spend")).toBe(false);
  expect(isPathAllowed("POST", "portal/keys")).toBe(true);
  expect(isPathAllowed("POST", "portal/credits/check")).toBe(false);
  expect(isPathAllowed("DELETE", "portal/keys/abc-123")).toBe(true);
});

test("signing in is by email only; wallet sign-in is not reachable", () => {
  for (const path of ["auth/email/request-code", "auth/email/verify-code"]) {
    expect(isPathAllowed("POST", path)).toBe(true);
  }
  expect(isPathAllowed("POST", "auth/siws/verify")).toBe(false);
});

test("a wallet deploy can ask for the nonce it signs", () => {
  expect(isPathAllowed("POST", "auth/siws/nonce")).toBe(true);
});

test("an account can switch to another wallet with its recovery key", () => {
  expect(isPathAllowed("POST", "users/me/wallet/recover-with-key")).toBe(true);
  expect(isPathAllowed("GET", "users/me/wallet/recover-with-key")).toBe(false);
});

test("a ticketing run executes through the run routes", () => {
  const run = "portal/runs/run1";
  for (const path of [
    `${run}/files/upload-url`,
    `${run}/files/uploaded`,
    `${run}/metadata`,
    `${run}/wallets`,
    `${run}/wallets/resolve`,
    `${run}/wallets/build`,
    `${run}/collection/build`,
    `${run}/tier/execute`,
    `${run}/batches/2/confirm`,
  ]) {
    expect(isPathAllowed("POST", path)).toBe(true);
  }
  expect(isPathAllowed("POST", `${run}/anything-else`)).toBe(false);
  expect(isPathAllowed("GET", `${run}/metadata`)).toBe(false);
});

test("certificate and data runs reach every step they use", () => {
  for (const step of ["certificate-metadata", "recipients", "recipients/resolve", "guests", "guests/resolve"]) {
    expect(isPathAllowed("POST", `portal/runs/run1/${step}`), step).toBe(true);
  }
  expect(isPathAllowed("POST", "portal/runs/run1/recipients/anything")).toBe(false);
});

test("the old ticketing prefix is gone", () => {
  for (const path of ["wallets/resolve", "tier/build", "batches/0/confirm", "files/upload-url"]) {
    expect(isPathAllowed("POST", `portal/runs/run1/ticketing/${path}`)).toBe(false);
  }
});

test("the portal no longer provisions, issues, pins or builds intents on its own key: those run inside a paid run", () => {
  for (const path of [
    "business/provisioning",
    "business/issuance/emission",
    "metadata/upload",
    "metadata/upload-file",
    "intents/create-tier",
    "intents/create-collection",
    "tx/sync",
  ]) {
    expect(isPathAllowed("POST", path)).toBe(false);
  }
});

test("the portal no longer polls intents: nothing in it builds one", () => {
  expect(isPathAllowed("GET", "intents/some-id")).toBe(false);
});

test("nothing unlisted gets through, whatever the method", () => {
  for (const method of ["GET", "POST", "PATCH", "PUT", "DELETE"]) {
    expect(isPathAllowed(method, "anything-unlisted")).toBe(false);
    expect(isPathAllowed(method, "admin/pricing")).toBe(false);
    expect(isPathAllowed(method, "orders")).toBe(false);
  }
});

test("a method with no list of its own allows nothing", () => {
  expect(isPathAllowed("PATCH", "portal/me")).toBe(false);
  expect(isPathAllowed("PUT", "portal/keys")).toBe(false);
});

test("a launchpad run is drafted, paid for and executed through its own routes", () => {
  expect(isPathAllowed("GET", "portal/runs")).toBe(true);
  expect(isPathAllowed("POST", "portal/runs")).toBe(true);
  expect(isPathAllowed("GET", "portal/runs/run1")).toBe(true);
  expect(isPathAllowed("PATCH", "portal/runs/run1")).toBe(true);
  for (const step of [
    "cancel",
    "checkout",
    "files/upload-url",
    "files/uploaded",
    "items/0/metadata",
    "batches/0/build",
    "batches/0/execute",
    "batches/0/confirm",
    "collection/build",
    "collection/execute",
    "collection/confirm",
  ]) {
    expect(isPathAllowed("POST", `portal/runs/run1/${step}`)).toBe(true);
  }
  expect(isPathAllowed("GET", "portal/runs/run1/batches/0")).toBe(true);
});

test("a run route does not open anything beside it", () => {
  expect(isPathAllowed("PATCH", "portal/keys/k1")).toBe(false);
  expect(isPathAllowed("DELETE", "portal/runs/run1")).toBe(false);
  expect(isPathAllowed("POST", "portal/runs/run1/files/anything")).toBe(false);
  expect(isPathAllowed("POST", "portal/runs/run1/batches/0/transfer")).toBe(false);
  expect(isPathAllowed("GET", "portal/runs/run1/progress/secret")).toBe(false);
});

test("an account can run a funding: list methods, start, sign, authorize, submit, read and cancel", () => {
  expect(isPathAllowed("GET", "portal/funding/methods")).toBe(true);
  expect(isPathAllowed("GET", "portal/funding/fi_123")).toBe(true);
  expect(isPathAllowed("POST", "portal/funding")).toBe(true);
  for (const step of ["challenge", "authorize", "submit", "cancel"]) {
    expect(isPathAllowed("POST", `portal/funding/fi_123/${step}`)).toBe(true);
  }
});

test("funding cannot be used to reach anything else", () => {
  expect(isPathAllowed("POST", "portal/funding/fi_123/settle")).toBe(false);
  expect(isPathAllowed("POST", "portal/funding/fi_123/challenge/extra")).toBe(false);
  expect(isPathAllowed("DELETE", "portal/funding/fi_123")).toBe(false);
  expect(isPathAllowed("PATCH", "portal/funding/fi_123")).toBe(false);
});

test("portal signs up with the code first, so register-account is not reachable", () => {
  expect(isPathAllowed("POST", "auth/email/register-account")).toBe(false);
  expect(isPathAllowed("POST", "auth/email/request-code")).toBe(true);
  expect(isPathAllowed("POST", "auth/email/verify-code")).toBe(true);
});
