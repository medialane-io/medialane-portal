"use client";

import { useCallback, useEffect, useState } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import type { LaunchpadRun, LaunchpadRunsClient, ServiceId } from "@medialane/sdk";
import { usePortalSession } from "@/hooks/use-portal-account";
import { useRunExecution, type RunContext } from "@/hooks/use-run-execution";
import { useRunsClient } from "@/hooks/use-runs-client";
import { useWalletNativeSession } from "@/hooks/use-wallet-native-session";
import type { RunView } from "@/lib/launchpad/report";

interface LaunchpadRunContext<E> extends RunContext<E> {
  client: LaunchpadRunsClient;
  userAddress: string;
  files: Map<string, File>;
}

interface Options<E> {
  service: ServiceId;
  describe(event: E): string;
  files: Map<string, File>;
  execute(run: LaunchpadRun, context: LaunchpadRunContext<E>): Promise<RunView>;
}

const messageOf = (error: unknown, fallback: string) => (error instanceof Error ? error.message : fallback);

export function useLaunchpadRun<E>({ service, describe, files, execute }: Options<E>) {
  const router = useRouter();
  const pathname = usePathname();
  const runParam = useSearchParams().get("run");
  const { address, signer } = useWalletNativeSession();
  const { account, refresh } = usePortalSession();
  const client = useRunsClient();

  const [run, setRun] = useState<RunView | null>(null);
  const [saved, setSaved] = useState<string | null>(null);
  const [missing, setMissing] = useState<string[]>([]);
  const [attached, setAttached] = useState<File[]>([]);

  const onSuccess = useCallback(() => void refresh(), [refresh]);
  const { phase, detail, error, busy, execute: runWith, save: saveWith, fail, clearError, close } = useRunExecution({
    client,
    signer,
    address,
    describe,
    onRun: setRun,
    onNeedsFiles: setMissing,
    onSuccess,
  });

  useEffect(() => {
    if (!runParam || run?.id === runParam) return;
    let current = true;
    client
      .get(runParam)
      .then((loaded) => current && setRun(loaded))
      .catch((e) => current && fail(messageOf(e, "Could not open this service."), "idle"));
    return () => {
      current = false;
    };
  }, [runParam, run?.id, client, fail]);

  function attach(incoming: File[]) {
    const names = new Set(incoming.map((file) => file.name));
    setAttached((current) => [...current.filter((file) => !names.has(file.name)), ...incoming]);
    setMissing((current) => current.filter((name) => !names.has(name)));
  }

  function save(spec: unknown) {
    return saveWith(async () => {
      const draft = run?.status === "DRAFT" ? await client.update(run.id, spec) : await client.create(service, spec);
      setSaved(JSON.stringify(spec));
      router.replace(`${pathname}?run=${draft.id}`);
      return draft;
    });
  }

  function unsaved(spec: unknown) {
    return saved === null ? spec !== null : JSON.stringify(spec) !== saved;
  }

  function start(target: LaunchpadRun) {
    setMissing([]);
    const everyFile = new Map([...files, ...attached.map((file) => [file.name, file] as const)]);
    return runWith(target, (context) => execute(target, { ...context, client, userAddress: address!, files: everyFile }));
  }

  async function cancel() {
    if (!run) return;
    try {
      setRun(await client.cancel(run.id));
      void refresh();
    } catch (e) {
      fail(messageOf(e, "Could not cancel this service."), "idle");
    }
  }

  function paid(target: LaunchpadRun) {
    void refresh();
    void start(target);
  }

  function startOver() {
    setRun(null);
    setSaved(null);
    setMissing([]);
    setAttached([]);
    clearError();
    router.replace(pathname);
  }

  return {
    run,
    status: run?.status ?? "DRAFT",
    missing,
    attach,
    phase,
    detail,
    error,
    busy,
    address,
    signer,
    client,
    balance: account?.creditBalance,
    save,
    unsaved,
    start,
    paid,
    cancel,
    startOver,
    close,
  };
}

export type LaunchpadTask = ReturnType<typeof useLaunchpadRun>;
