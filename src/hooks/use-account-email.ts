"use client";

import { useCallback } from "react";
import { useSession, refreshSession } from "@/hooks/use-session";
import { getMedialaneClient } from "@/lib/medialane-client";
import type { EmailStatus } from "@medialane/ui";

export function useAccountEmail() {
  const { session } = useSession();
  const status: EmailStatus | null = session?.email
    ? { email: session.email, verified: !session.emailDeadline, deadline: session.emailDeadline }
    : null;

  const markVerified = useCallback(() => void refreshSession(), []);

  const changeEmail = useCallback(async (email: string) => {
    await getMedialaneClient().api.account.changeMyEmail(email);
    await refreshSession();
  }, []);

  return { status, markVerified, changeEmail };
}
