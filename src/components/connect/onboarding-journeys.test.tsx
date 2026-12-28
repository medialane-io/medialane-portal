import { afterEach, beforeEach, describe, expect, mock, test } from "bun:test";
import { cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { MedialaneApiError, type WalletRecovery } from "@medialane/sdk";

const WALLET = "0x01575d29b83d7828cd1d833ef785083b809adeb187b6ac14aab21db568f2bf02";

const api = { account: { emailExists: mock<(email: string) => Promise<boolean>>(async () => false), requestEmailCode: mock<(email: string) => Promise<object>>(async () => ({})), verifyEmailCode: mock<(email: string, code: string) => Promise<object>>(async () => ({})), upsertMyWallet: mock<(token: string, body: object) => Promise<object>>(async () => ({})), sessionWallet: () => getSessionWallet(), walletRecovery: mock(async () => recoveryStatus), contactSupport: mock(async () => ({})) } };
const NO_RECOVERY: WalletRecovery = { enabled: false, state: "none", readyAt: null, securityPeriod: null, newOwnerGuid: null, guardianPubkey: null };
let recoveryStatus: WalletRecovery = NO_RECOVERY;
const completeDeployment = mock<(onStep: (s: string) => void, opts?: { replace?: boolean }) => Promise<{ sealed: object }>>(async () => ({ sealed: {} }));
const getSessionWallet = mock<() => Promise<{ walletAddress: string; needsKeySetup: boolean } | null>>(async () => null);
let localAddress: string | null = null;
let pendingAddress: string | null = null;
let ownerCheck: () => Promise<boolean> = async () => true;

const real = {
  client: await import("@/lib/wallet/client"),
  store: await import("@/lib/wallet/store"),
  devices: await import("@/lib/wallet/devices"),
  confetti: await import("@medialane/ui/utils/media-wallet/confetti"),
  session: await import("@/hooks/use-wallet-native-session"),
  sessionHook: await import("@medialane/ui/utils/use-session"),
};

mock.module("@/lib/medialane-client", () => ({ getMedialaneClient: () => ({ api }) }));
mock.module("@/lib/wallet/client", () => ({ ...real.client, mediaWallet: { ...real.client.mediaWallet, completeDeployment }, appWallet: { ...real.client.appWallet, getClient: () => ({ api }) } }));
mock.module("@/lib/wallet/store", () => ({ ...real.store, loadSealedOwner: () => (localAddress ? { address: localAddress, ownerPubKey: "0xabc" } : null), loadPendingWalletAddress: () => pendingAddress }));
mock.module("@/lib/wallet/devices", () => ({ ...real.devices, isOwnerOf: () => ownerCheck() }));
mock.module("@medialane/ui/utils/media-wallet/confetti", () => ({ ...real.confetti, fireConfetti: () => {} }));
mock.module("@/hooks/use-wallet-native-session", () => ({ ...real.session, useWalletNativeSession: () => ({ hasWallet: false }) }));
let session: { email: string; walletAddress: string | null } | null = null;
mock.module("@medialane/ui/utils/use-session", () => ({ ...real.sessionHook, useSession: () => ({ session, isLoading: false }), refreshSession: async () => undefined }));

const { OnboardingFlow } = await import("./onboarding-flow");

const done: Array<{ celebrated: boolean }> = [];
const onDone = (result: { celebrated: boolean }) => void done.push(result);

beforeEach(() => {
  done.length = 0;
  localAddress = null;
  pendingAddress = null;
  ownerCheck = async () => true;
  session = null;
  for (const m of [api.account.emailExists, api.account.requestEmailCode, api.account.verifyEmailCode, api.account.upsertMyWallet]) m.mockClear();
  completeDeployment.mockClear();
  getSessionWallet.mockClear();
  localStorage.clear();
  recoveryStatus = NO_RECOVERY;
  api.account.emailExists.mockImplementation(async () => false);
  api.account.verifyEmailCode.mockImplementation(async () => ({}));
  completeDeployment.mockImplementation(async () => ({ sealed: {} }));
  getSessionWallet.mockImplementation(async () => null);
});
afterEach(cleanup);

async function enterEmail(email: string) {
  render(<OnboardingFlow onDone={onDone} />);
  fireEvent.change(screen.getByPlaceholderText("you@example.com"), { target: { value: email } });
  fireEvent.click(screen.getByRole("button", { name: "Continue" }));
}

async function enterCode(code = "123456") {
  const input = await waitFor(() => {
    const el = document.querySelector("input[data-input-otp]");
    if (!el) throw new Error("code input not shown");
    return el as HTMLInputElement;
  });
  fireEvent.change(input, { target: { value: code } });
}

describe("someone signed in whose account has no wallet yet", () => {
  test("goes straight to the wallet step, with no code asked again", async () => {
    session = { email: "signed-in@example.com", walletAddress: null };
    render(<OnboardingFlow onDone={onDone} />);
    await waitFor(() => expect(done).toEqual([{ celebrated: true }]));
    expect(completeDeployment).toHaveBeenCalledTimes(1);
    expect(api.account.requestEmailCode).not.toHaveBeenCalled();
  });
});

describe("a new account", () => {
  test("proves the email with a code first, then makes a wallet and celebrates without a separate link call", async () => {
    await enterEmail("new@example.com");
    await enterCode();
    await waitFor(() => expect(done).toEqual([{ celebrated: true }]));
    expect(api.account.emailExists).toHaveBeenCalledWith("new@example.com");
    expect(api.account.requestEmailCode).toHaveBeenCalledWith("new@example.com");
    expect(api.account.verifyEmailCode).toHaveBeenCalledWith("new@example.com", "123456");
    expect(getSessionWallet).not.toHaveBeenCalled();
    expect(completeDeployment).toHaveBeenCalledTimes(1);
    expect(api.account.upsertMyWallet).not.toHaveBeenCalled();
  });

  test("never makes a wallet before the code is verified", async () => {
    await enterEmail("early@example.com");
    await waitFor(() => expect(screen.getByText(/Enter the 6-digit code/)).toBeTruthy());
    expect(completeDeployment).not.toHaveBeenCalled();
  });
});

describe("an address that already has an account", () => {
  beforeEach(() => {
    api.account.emailExists.mockImplementation(async () => true);
  });

  test("on the device holding the key, signs in and finishes with no new wallet and no celebration", async () => {
    localAddress = WALLET;
    getSessionWallet.mockImplementation(async () => ({ walletAddress: WALLET, needsKeySetup: false }));
    await enterEmail("back@example.com");
    await enterCode();
    await waitFor(() => expect(done).toEqual([{ celebrated: false }]));
    expect(completeDeployment).not.toHaveBeenCalled();
  });

  test("still finishes when the network cannot say whether the key is on the wallet", async () => {
    localAddress = WALLET;
    ownerCheck = async () => {
      throw new TypeError("Failed to fetch");
    };
    getSessionWallet.mockImplementation(async () => ({ walletAddress: WALLET, needsKeySetup: false }));
    await enterEmail("offline@example.com");
    await enterCode();
    await waitFor(() => expect(done).toEqual([{ celebrated: false }]));
    expect(completeDeployment).not.toHaveBeenCalled();
  });

  test("a key taken off the wallet is offered the ways back in", async () => {
    localAddress = WALLET;
    ownerCheck = async () => false;
    getSessionWallet.mockImplementation(async () => ({ walletAddress: WALLET, needsKeySetup: false }));
    await enterEmail("removed@example.com");
    await enterCode();
    await waitFor(() => expect(document.querySelector("input[data-input-otp]")).toBeNull());
    expect(done).toEqual([]);
    expect(completeDeployment).not.toHaveBeenCalled();
  });

  test("an interrupted replacement picks up where it stopped", async () => {
    pendingAddress = WALLET;
    getSessionWallet.mockImplementation(async () => ({ walletAddress: WALLET, needsKeySetup: false }));
    await enterEmail("resume@example.com");
    await enterCode();
    await waitFor(() => expect(completeDeployment).toHaveBeenCalledTimes(1));
    expect(completeDeployment.mock.calls[0]?.[1]).toEqual({ replace: false });
  });

  describe("on a browser with no key", () => {
    beforeEach(() => {
      getSessionWallet.mockImplementation(async () => ({ walletAddress: WALLET, needsKeySetup: false }));
    });

    test("offers every way back in, with no dead end", async () => {
      await enterEmail("newdevice@example.com");
      await enterCode();
      await screen.findByRole("button", { name: /Use recovery key/ });
      for (const name of [/Start a new wallet/, /Use a different email/, /Contact support/]) {
        expect(screen.getByRole("button", { name })).toBeTruthy();
      }
      expect(screen.queryByText(/Approve this device/)).toBeNull();
      expect(done).toEqual([]);
      expect(completeDeployment).not.toHaveBeenCalled();
    });

    test("can start a new wallet after confirming, and it replaces the old one", async () => {
      await enterEmail("fresh-start@example.com");
      await enterCode();
      fireEvent.click(await screen.findByRole("button", { name: /Start a new wallet/ }));
      await screen.findByText("Items in the current wallet stay there.");
      expect(completeDeployment).not.toHaveBeenCalled();
      fireEvent.click(screen.getByRole("button", { name: "Start a new wallet" }));
      await waitFor(() => expect(done).toEqual([{ celebrated: true }]));
      expect(completeDeployment.mock.calls[0][1]).toEqual({ replace: true });
    });

    test("can sign out and use a different email", async () => {
      const fetchMock = mock(async () => new Response(null, { status: 204 }));
      const realFetch = globalThis.fetch;
      globalThis.fetch = fetchMock as unknown as typeof fetch;
      try {
        await enterEmail("wrong@example.com");
        await enterCode();
        fireEvent.click(await screen.findByRole("button", { name: /Use a different email/ }));
        const input = (await screen.findByPlaceholderText("you@example.com")) as HTMLInputElement;
        expect(input.value).toBe("");
        expect(fetchMock).toHaveBeenCalledWith("/api/session", { method: "DELETE" });
      } finally {
        globalThis.fetch = realFetch;
      }
    });

    test("offers linking by email and a new wallet when the account has email linking on", async () => {
      recoveryStatus = { ...NO_RECOVERY, enabled: true, securityPeriod: 3 * 86_400 };
      await enterEmail("linked@example.com");
      await enterCode();
      expect(await screen.findByRole("button", { name: /Link by email/ })).toBeTruthy();
      expect(screen.getByText("Opens the wallet here after a 3-day safety wait. An email confirms each step.")).toBeTruthy();
      expect(screen.getByRole("button", { name: /Start a new wallet/ })).toBeTruthy();
    });
  });

  test("an account that never got a wallet is given one", async () => {
    await enterEmail("retry@example.com");
    await enterCode();
    await waitFor(() => expect(done).toEqual([{ celebrated: true }]));
    expect(completeDeployment).toHaveBeenCalledTimes(1);
  });

  test("an incomplete email address is refused before any code is sent", async () => {
    await enterEmail("name@");
    await screen.findByText(/full email address/);
    expect(api.account.emailExists).not.toHaveBeenCalled();
    expect(api.account.requestEmailCode).not.toHaveBeenCalled();
  });

  test("a wrong code shows a message and lets them try again", async () => {
    api.account.verifyEmailCode.mockImplementationOnce(async () => {
      throw new MedialaneApiError(400, "Incorrect code", undefined, { error: "Incorrect code" });
    });
    await enterEmail("typo@example.com");
    await enterCode("000000");
    await waitFor(() => expect(screen.getByText("Incorrect code")).toBeTruthy());
    expect(done).toEqual([]);
    expect(getSessionWallet).not.toHaveBeenCalled();
  });
});

describe("when the passkey step fails", () => {
  test("a closed prompt says so, and Try again resumes and finishes", async () => {
    const cancelled = Object.assign(new Error("Passkey prompt was cancelled."), { name: "PasskeyCancelledError" });
    completeDeployment.mockImplementationOnce(async () => {
      throw cancelled;
    });
    await enterEmail("closed@example.com");
    await enterCode();
    await waitFor(() => expect(screen.getByText(/The passkey prompt was closed|regular browser window/)).toBeTruthy());
    expect(done).toEqual([]);
    fireEvent.click(screen.getByRole("button", { name: "Try again" }));
    await waitFor(() => expect(done).toEqual([{ celebrated: true }]));
    expect(completeDeployment).toHaveBeenCalledTimes(2);
  });

  test("a passkey that can't protect a wallet keeps the account, says so, and retries only the wallet", async () => {
    const unsupported = Object.assign(new Error("unsupported"), { name: "PasskeyUnsupportedError", reason: "no-prf" });
    completeDeployment.mockImplementationOnce(async () => {
      throw unsupported;
    });
    await enterEmail("no-prf@example.com");
    await enterCode();
    await waitFor(() => expect(screen.getByText(/Your account is saved/)).toBeTruthy());
    expect(done).toEqual([]);
    fireEvent.click(screen.getByRole("button", { name: "Try again" }));
    await waitFor(() => expect(done).toEqual([{ celebrated: true }]));
    expect(api.account.verifyEmailCode).toHaveBeenCalledTimes(1);
    expect(completeDeployment).toHaveBeenCalledTimes(2);
  });
});

describe("resuming wallet setup for an account that is already signed in", () => {
  test("starts on the wallet step with no email prompt and finishes", async () => {
    render(<OnboardingFlow start="wallet" onDone={onDone} />);
    expect(screen.queryByPlaceholderText("you@example.com")).toBeNull();
    await waitFor(() => expect(done).toEqual([{ celebrated: true }]));
    expect(completeDeployment).toHaveBeenCalledTimes(1);
    expect(api.account.upsertMyWallet).not.toHaveBeenCalled();
  });
});
