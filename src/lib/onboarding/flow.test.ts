import { describe, expect, test } from "bun:test";
import { flowReducer, initialFlow, type FlowEvent, type FlowState } from "./flow";

const run = (state: FlowState, ...events: FlowEvent[]): FlowState => events.reduce(flowReducer, state);
const fresh = initialFlow("email");

describe("where the flow starts", () => {
  test("on the email step, or straight on the wallet step when resuming", () => {
    expect(initialFlow("email").step).toBe("email");
    expect(initialFlow("wallet").step).toBe("creating-passkey");
  });

  test("with no error, a retry available, no account known and no wallet being replaced", () => {
    expect(fresh).toEqual({ step: "email", error: null, canRetry: true, accountExisted: false, replacing: false });
  });
});

describe("a new user's journey", () => {
  test("email, code, then wallet steps, then done", () => {
    let s = run(fresh, { type: "email-submitted" });
    expect(s.step).toBe("checking-email");
    s = run(s, { type: "account-found", exists: false }, { type: "code-sent" });
    expect(s).toMatchObject({ step: "code", accountExisted: false });
    s = run(s, { type: "code-submitted" });
    expect(s.step).toBe("verifying-code");
    s = run(s, { type: "wallet-setup-started" }, { type: "wallet-progress", step: "deploying" });
    expect(s.step).toBe("deploying");
    expect(run(s, { type: "finished" }).step).toBe("done");
  });
});

describe("an address that already has an account", () => {
  test("remembers that and moves through the code steps", () => {
    let s = run(fresh, { type: "email-submitted" }, { type: "account-found", exists: true }, { type: "code-sent" });
    expect(s).toMatchObject({ step: "code", accountExisted: true });
    s = run(s, { type: "code-submitted" });
    expect(s.step).toBe("verifying-code");
  });

  test("a wrong code goes back to the code step with the message, and clears when they try again", () => {
    let s = run(fresh, { type: "code-submitted" }, { type: "code-failed", message: "Incorrect code" });
    expect(s).toMatchObject({ step: "code", error: "Incorrect code" });
    s = run(s, { type: "code-submitted" });
    expect(s).toMatchObject({ step: "verifying-code", error: null });
  });

  test("a failure sending the code stays on the email step with the message", () => {
    expect(run(fresh, { type: "email-submitted" }, { type: "email-step-failed", message: "Couldn't send" })).toMatchObject({
      step: "email",
      error: "Couldn't send",
    });
  });
});

describe("a returning user on a device with no key", () => {
  test("is shown the ways back in", () => {
    const s = run(fresh, { type: "code-submitted" }, { type: "key-needed" });
    expect(s).toMatchObject({ step: "restore-key", error: null });
  });

  test("starting a new wallet is remembered so a retry replaces again", () => {
    const s = run(fresh, { type: "wallet-setup-started", replace: true }, { type: "wallet-failed", message: "Closed", canRetry: true });
    expect(s).toMatchObject({ step: "creating-passkey", replacing: true });
  });

  test("using a different email starts over from the email step", () => {
    const s = run(fresh, { type: "code-submitted" }, { type: "key-needed" }, { type: "start-over" });
    expect(s).toEqual(fresh);
  });
});

describe("when the wallet step fails", () => {
  test("it stays on the wallet step with the message and says whether a retry can work", () => {
    const s = run(fresh, { type: "wallet-setup-started" }, { type: "wallet-failed", message: "Closed", canRetry: true });
    expect(s).toMatchObject({ step: "creating-passkey", error: "Closed", canRetry: true });
    expect(run(s, { type: "wallet-failed", message: "Unsupported", canRetry: false }).canRetry).toBe(false);
  });

  test("starting again clears the message and allows a retry", () => {
    const s = run(fresh, { type: "wallet-failed", message: "x", canRetry: false }, { type: "wallet-setup-started" });
    expect(s).toMatchObject({ error: null, canRetry: true, step: "creating-passkey" });
  });
});

