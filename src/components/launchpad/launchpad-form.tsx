"use client";

import type { ReactNode } from "react";
import Link from "next/link";
import { ClaimRail, ServiceFormShell } from "@medialane/ui";
import { ArrowLeft, Coins, Loader2, Upload, type LucideIcon } from "lucide-react";
import { Button } from "@medialane/ui/button";
import type { LaunchpadTask } from "@/hooks/use-launchpad-run";
import { runSize } from "@/lib/launchpad/run-size";
import { CheckoutPanel } from "./checkout-panel";
import { TaskDialog } from "./task-dialog";

export interface LaunchpadFormWords {
  title: string;
  subtitle: string;
  working: string;
  unit: string;
  done: string;
}

const counted = (count: number, unit: string) => `${count.toLocaleString("en-US")} ${count === 1 ? unit : `${unit}s`}`;

function AttachFiles({ names, onFiles, disabled }: { names: string[]; onFiles: (files: File[]) => void; disabled: boolean }) {
  return (
    <div className="space-y-3">
      <p className="text-sm">Attach these files to continue: {names.join(", ")}</p>
      <label
        className="flex cursor-pointer flex-col items-center gap-2 rounded-xl border-2 border-dashed border-border p-8 text-center transition-colors hover:border-primary/50"
        onDragOver={(e) => e.preventDefault()}
        onDrop={(e) => {
          e.preventDefault();
          onFiles([...e.dataTransfer.files]);
        }}
      >
        <input type="file" multiple className="sr-only" disabled={disabled} onChange={(e) => onFiles([...(e.target.files ?? [])])} />
        <Upload className="h-5 w-5 text-muted-foreground" />
        <span className="text-sm text-muted-foreground">Drop the files here, or click to choose them</span>
      </label>
    </div>
  );
}

export function LaunchpadForm({
  task,
  words,
  icon: Icon,
  included,
  steps,
  spec,
  onStartOver,
  children,
}: {
  task: LaunchpadTask;
  words: LaunchpadFormWords;
  icon: LucideIcon;
  included: { icon: LucideIcon; title: string; desc: string }[];
  steps: readonly { title: string }[];
  spec: unknown;
  onStartOver?: () => void;
  children: ReactNode;
}) {
  const { run, status, busy, missing } = task;
  const size = counted(runSize(run?.spec), words.unit);

  return (
    <div className="pt-12 lg:pt-6">
      <TaskDialog
        open={task.phase !== "idle"}
        title={words.working}
        phase={task.phase}
        detail={task.detail}
        error={task.error}
        successLine={`${size} ${words.done}`}
        onClose={task.close}
      />
      <ServiceFormShell
        icon={<Icon className="h-4 w-4 text-white" />}
        title={words.title}
        subtitle={words.subtitle}
        backSlot={
          <Link href="/launchpad" className="inline-flex items-center gap-1.5 text-sm text-muted-foreground transition-colors hover:text-foreground">
            <ArrowLeft className="h-4 w-4" />
            Launchpad
          </Link>
        }
        aside={
          <ClaimRail
            included={included}
            steps={steps.map((step) => step.title)}
            trustIcon={Coins}
            trustLead="One payment for the service."
            trust="Credits it does not use come back to your balance."
          />
        }
      >
        <div className="space-y-10 pt-4 text-sm">
          {status === "DRAFT" ? (
            <>
              {children}
              <Button onClick={() => void task.save(spec)} disabled={busy || spec === null} size="lg">
                {busy ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : null}
                {run ? "Save changes" : "Save and review"}
              </Button>
              {run?.quote && task.unsaved(spec) ? (
                <p className="text-muted-foreground">Save your changes to see the new total.</p>
              ) : run?.quote ? (
                <CheckoutPanel run={run} size={size} quote={run.quote} balance={task.balance} signer={task.signer} client={task.client} onPaid={task.paid} />
              ) : null}
            </>
          ) : null}

          {run && (status === "PAID" || status === "RUNNING") ? (
            <section className="space-y-4">
              <h2 className="text-lg font-semibold">This service is paid for</h2>
              <p className="text-muted-foreground">{size}. You can continue at any time from where it stopped.</p>
              {missing.length > 0 ? <AttachFiles names={missing} onFiles={task.attach} disabled={busy} /> : null}
              <div className="flex flex-wrap gap-3">
                <Button onClick={() => task.start(run)} disabled={busy || missing.length > 0} size="lg">
                  {busy ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : null}
                  Continue
                </Button>
                <Button variant="ghost" onClick={task.cancel} disabled={busy}>
                  Cancel and refund what is left
                </Button>
              </div>
            </section>
          ) : null}

          {run && (status === "COMPLETED" || status === "CANCELLED") ? (
            <section className="space-y-4">
              <h2 className="text-lg font-semibold">
                {status === "COMPLETED" ? `${size} ${words.done}` : "This service was cancelled. The credits it did not use are back in your balance."}
              </h2>
              <Button
                onClick={() => {
                  onStartOver?.();
                  task.startOver();
                }}
              >
                Start the service again
              </Button>
            </section>
          ) : null}

          {task.error && task.phase === "idle" ? <p className="text-destructive">{task.error}</p> : null}
        </div>
      </ServiceFormShell>
    </div>
  );
}
