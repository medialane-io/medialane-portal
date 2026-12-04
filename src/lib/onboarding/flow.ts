export type OnboardingStep =
  | "email"
  | "checking-email"
  | "code"
  | "verifying-code"
  | "creating-passkey"
  | "deploying"
  | "restore-key"
  | "done";

export interface FlowState {
  step: OnboardingStep;
  error: string | null;
  canRetry: boolean;
  accountExisted: boolean;
  replacing: boolean;
}

export type FlowEvent =
  | { type: "email-submitted" }
  | { type: "account-found"; exists: boolean }
  | { type: "code-sent" }
  | { type: "email-step-failed"; message: string }
  | { type: "code-submitted" }
  | { type: "code-failed"; message: string | null }
  | { type: "wallet-setup-started"; replace?: boolean }
  | { type: "wallet-progress"; step: "creating-passkey" | "deploying" }
  | { type: "wallet-failed"; message: string; canRetry: boolean }
  | { type: "key-needed" }
  | { type: "finished" }
  | { type: "start-over" };

export const initialFlow = (start: "email" | "wallet"): FlowState => ({
  step: start === "wallet" ? "creating-passkey" : "email",
  error: null,
  canRetry: true,
  accountExisted: false,
  replacing: false,
});

export function flowReducer(state: FlowState, event: FlowEvent): FlowState {
  switch (event.type) {
    case "email-submitted":
      return { ...state, step: "checking-email", error: null };
    case "account-found":
      return { ...state, accountExisted: event.exists };
    case "code-sent":
      return { ...state, step: "code", error: null };
    case "email-step-failed":
      return { ...state, step: "email", error: event.message };
    case "code-submitted":
      return { ...state, step: "verifying-code", error: null };
    case "code-failed":
      return { ...state, step: "code", error: event.message };
    case "wallet-setup-started":
      return { ...state, step: "creating-passkey", error: null, canRetry: true, replacing: event.replace === true };
    case "wallet-progress":
      return { ...state, step: event.step };
    case "wallet-failed":
      return { ...state, step: "creating-passkey", error: event.message, canRetry: event.canRetry };
    case "key-needed":
      return { ...state, step: "restore-key", error: null };
    case "finished":
      return { ...state, step: "done" };
    case "start-over":
      return initialFlow("email");
  }
}
