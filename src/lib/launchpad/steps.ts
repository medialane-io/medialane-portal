import type { ConfirmResult } from "@medialane/sdk";
import { MissingFilesError, throwIfAborted, untilConfirmed, type PollDeps } from "./engine";

type SharedEvent = { kind: "collection" } | { kind: "batch"; index: number } | { kind: "confirming" };

export interface SharedStepOptions {
  deps: PollDeps & { sponsored(base: string): Promise<string> };
  emit(event: SharedEvent): void;
  collectionBase(runId: string): string;
  batchBase(runId: string, index: number): string;
  confirmCollection(runId: string): Promise<ConfirmResult>;
  confirmBatch(runId: string, index: number): Promise<ConfirmResult>;
}

function transactionPacingMs(minMs = 1000, maxMs = 10000): number {
  return minMs + Math.random() * (maxMs - minMs);
}

export const pacedBy = (deps: Pick<PollDeps, "wait">) => () => deps.wait(transactionPacingMs());

export function sharedSteps({ deps, emit, ...o }: SharedStepOptions) {
  const pace = pacedBy(deps);
  const confirm = async (check: () => Promise<ConfirmResult>) => {
    emit({ kind: "confirming" });
    return (await untilConfirmed(deps, check)).report;
  };

  return {
    confirm,
    collection: async (_next: unknown, id: string) => {
      emit({ kind: "collection" });
      await deps.sponsored(o.collectionBase(id));
    },
    "wait-collection": (_next: unknown, id: string) => confirm(() => o.confirmCollection(id)),
    batch: async (next: { index: number }, id: string) => {
      emit({ kind: "batch", index: next.index });
      await pace();
      await deps.sponsored(o.batchBase(id, next.index));
    },
    wait: (next: { index: number }, id: string) => confirm(() => o.confirmBatch(id, next.index)),
  };
}

export interface FilesUploadOptions {
  files: Map<string, File>;
  client: {
    uploadUrl(runId: string, name: string): Promise<string>;
    uploaded(runId: string, name: string, cid: string): Promise<unknown>;
  };
  putFile(url: string, file: File): Promise<string>;
  signal?: AbortSignal;
  emit(event: { kind: "upload"; name: string; done: number; total: number }): void;
}

export function filesUploadStep({ files, client, putFile, signal, emit }: FilesUploadOptions) {
  return async (next: { files: string[] }, id: string) => {
    const missing = next.files.filter((name) => !files.has(name));
    if (missing.length > 0) throw new MissingFilesError(missing);
    for (const [done, name] of next.files.entries()) {
      throwIfAborted(signal);
      emit({ kind: "upload", name, done, total: next.files.length });
      const url = await client.uploadUrl(id, name);
      const cid = await putFile(url, files.get(name)!);
      await client.uploaded(id, name, cid);
    }
  };
}
