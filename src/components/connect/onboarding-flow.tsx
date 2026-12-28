"use client";

import { EmailCodeEntry, describeError, describeWalletFailure, detectPasskeySupport, isPasskeyCancelled } from "@medialane/ui";
import { useCallback, useEffect, useReducer, useRef, useState } from "react";
import { Button } from "@medialane/ui/button";
import { Alert, AlertDescription } from "@medialane/ui/alert";
import { Input } from "@medialane/ui/input";
import { Loader2, AlertCircle, CheckCircle2 } from "lucide-react";
import { getMedialaneClient } from "@/lib/medialane-client";
import { loadLocalKeys } from "@/lib/wallet/local-keys";
import { useWalletNativeSession } from "@/hooks/use-wallet-native-session";
import { refreshSession, useSession } from "@medialane/ui/utils/use-session";
import { useEmailCode } from "@/hooks/use-email-code";
import { fireConfetti } from "@medialane/ui/utils/media-wallet/confetti";
import { mediaWallet } from "@/lib/wallet/client";
import { afterCodeVerified, isEmailAddress } from "@/lib/onboarding/decisions";
import { flowReducer, initialFlow, type OnboardingStep } from "@/lib/onboarding/flow";
import { NewBrowserWallet } from "./new-browser-wallet";

export type { OnboardingStep };

const WALLET_STEPS: OnboardingStep[] = ["creating-passkey", "deploying"];

export function isWalletStep(step: OnboardingStep): boolean {
  return WALLET_STEPS.includes(step);
}

export function walletStepLabel(step: OnboardingStep): string {
  if (step === "deploying") return "Setting up your wallet…";
  return "Creating passkey…";
}

export interface OnboardingFlowProps {
  start?: "email" | "wallet";
  onDone?: (result: { celebrated: boolean }) => void;
  onStepChange?: (step: OnboardingStep) => void;
}

export function OnboardingFlow({ start = "email", onDone, onStepChange }: OnboardingFlowProps) {
  const [flow, dispatch] = useReducer(flowReducer, start, initialFlow);
  const [email, setEmail] = useState("");
  const emailCode = useEmailCode(email);
  const walletStartedRef = useRef(false);

  const { hasWallet } = useWalletNativeSession();
  const { session, isLoading: sessionLoading } = useSession();
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);

  useEffect(() => {
    onStepChange?.(flow.step);
  }, [flow.step, onStepChange]);

  const switchEmail = async () => {
    await fetch("/api/session", { method: "DELETE" });
    await refreshSession();
    setEmail("");
    walletStartedRef.current = false;
    dispatch({ type: "start-over" });
  };

  const finish = useCallback(
    (celebrated = false) => {
      if (celebrated) fireConfetti();
      dispatch({ type: "finished" });
      onDone?.({ celebrated });
    },
    [onDone],
  );

  const failWallet = useCallback(async (err: unknown) => {
    const notice = describeWalletFailure(err, isPasskeyCancelled(err) ? await detectPasskeySupport() : "unknown");
    dispatch({ type: "wallet-failed", message: notice.message, canRetry: notice.canRetry });
  }, []);

  const runWalletSetup = useCallback(async (replace = false) => {
    dispatch({ type: "wallet-setup-started", replace });
    try {
      await mediaWallet.completeDeployment((step) => dispatch({ type: "wallet-progress", step }), { replace });
      await refreshSession();
      finish(true);
    } catch (err) {
      console.error("wallet setup failed", err);
      await failWallet(err);
    }
  }, [finish, failWallet]);

  useEffect(() => {
    if (start !== "wallet" || walletStartedRef.current) return;
    walletStartedRef.current = true;
    void runWalletSetup();
  }, [start, runWalletSetup]);

  useEffect(() => {
    if (start !== "email" || flow.step !== "email" || !mounted || sessionLoading || !session) return;
    if (hasWallet) {
      finish();
      return;
    }
    if (!session.walletAddress && !walletStartedRef.current) {
      walletStartedRef.current = true;
      void runWalletSetup();
    }
  }, [start, flow.step, mounted, sessionLoading, session, hasWallet, finish, runWalletSetup]);

  const requestLoginCode = async () => {
    if (await emailCode.send(email)) dispatch({ type: "code-sent" });
    else dispatch({ type: "email-step-failed", message: "Couldn't send the code. Please try again." });
  };

  const continueWithEmail = async () => {
    if (!isEmailAddress(email)) {
      dispatch({ type: "email-step-failed", message: "Please enter your full email address, like name@example.com." });
      return;
    }
    dispatch({ type: "email-submitted" });
    try {
      const { exists } = await getMedialaneClient().api.account.emailExists(email).then((exists) => ({ exists }));
      dispatch({ type: "account-found", exists });
      await requestLoginCode();
    } catch {
      dispatch({ type: "email-step-failed", message: "Something went wrong. Please try again." });
    }
  };

  const verifyLoginCode = async (codeOverride?: string) => {
    dispatch({ type: "code-submitted" });
    if (!(await emailCode.verify({ code: codeOverride }))) {
      dispatch({ type: "code-failed", message: null });
      return;
    }
    try {
      await refreshSession();
      const wallet = flow.accountExisted ? await getMedialaneClient().api.account.sessionWallet() : null;
      const next = afterCodeVerified(wallet, await loadLocalKeys());
      if (next.type === "finish") finish();
      else if (next.type === "restore-key") dispatch({ type: "key-needed" });
      else await runWalletSetup();
    } catch (err) {
      emailCode.fail(describeError(err).message);
      dispatch({ type: "code-failed", message: null });
    }
  };


  const { step, error, canRetry, replacing } = flow;

  const errorBanner = error ? (
    <Alert variant="destructive" className="w-full">
      <AlertCircle className="h-4 w-4" />
      <AlertDescription>{error}</AlertDescription>
    </Alert>
  ) : null;

  if (step === "done") {
    return (
      <div className="flex items-center gap-2 py-2 text-sm text-emerald-500">
        <CheckCircle2 className="h-4 w-4" />
        You&apos;re all set.
      </div>
    );
  }

  if (isWalletStep(step)) {
    return (
      <div className="w-full space-y-3">
        {errorBanner}
        {error ? (
          <p className="text-xs text-muted-foreground">
            Your account is saved. You can finish your wallet later by signing in with your email, here or on another
            device.
          </p>
        ) : null}
        {error ? (
          canRetry ? (
            <Button onClick={() => void runWalletSetup(replacing)} size="lg" className="w-full">
              Try again
            </Button>
          ) : null
        ) : (
          <div className="flex w-full items-center gap-2 py-2.5 text-sm text-muted-foreground">
            <Loader2 className="h-4 w-4 animate-spin" />
            {walletStepLabel(step)}
          </div>
        )}
        {error ? null : (
          <p className="text-xs text-muted-foreground">
            Use your passkey, Face ID or Touch ID to secure your account.
          </p>
        )}
      </div>
    );
  }

  if (step === "restore-key") {
    return (
      <NewBrowserWallet
        onRecovered={() => finish()}
        onStartNew={() => void runWalletSetup(true)}
        onUseAnotherEmail={() => void switchEmail()}
      />
    );
  }

  if (step === "code" || step === "verifying-code") {
    return (
      <div className="w-full space-y-3">
        {errorBanner}
        <p className="text-sm text-muted-foreground">
          Enter the 6-digit code we sent to <span className="text-foreground">{email}</span>.
        </p>
        <EmailCodeEntry emailCode={emailCode} onVerify={(code) => void verifyLoginCode(code)} />
      </div>
    );
  }

  const busy = step === "checking-email";

  return (
    <div className="w-full space-y-3">
      {errorBanner}
      <Input
        type="email"
        inputMode="email"
        autoComplete="email"
        placeholder="you@example.com"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        disabled={busy}
        className="w-full h-12"
        onKeyDown={(e) => {
          if (e.key === "Enter" && email) void continueWithEmail();
        }}
      />
      <Button size="lg" className="w-full gap-2" onClick={() => void continueWithEmail()} disabled={busy || !email}>
        {busy ? <Loader2 className="h-4 w-4 animate-spin" /> : null}
        Continue
      </Button>
    </div>
  );
}
