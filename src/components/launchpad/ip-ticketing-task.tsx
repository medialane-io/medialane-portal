"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { ServiceHeader } from "@medialane/ui";
import { ArrowLeft, Loader2, Ticket, Users } from "lucide-react";
import { Button } from "@medialane/ui/button";
import { Input } from "@medialane/ui/input";
import { Textarea } from "@medialane/ui/textarea";
import { useWalletNativeSession } from "@/hooks/use-wallet-native-session";
import { usePortalSession } from "@/hooks/use-portal-account";
import { useRunsClient } from "@/hooks/use-runs-client";
import { useRunExecution } from "@/hooks/use-run-execution";
import { useArtwork } from "@/hooks/use-artwork";
import { useGroupChoice } from "@/hooks/use-group-choice";
import { CheckoutPanel } from "@/components/launchpad/checkout-panel";
import type { CollectionOption } from "./collection-picker";
import { GroupSection } from "./group-section";
import { collectionFiles, collectionImageProblem } from "@/lib/launchpad/collection-choice";
import { LicensingTerms } from "./licensing-terms";
import { RecipientsSection } from "./recipients-section";
import { ArtworkDrop } from "./artwork-drop";
import { ClosedRunSection, PaidRunSection, recipientCount } from "./issued-run-sections";
import { Field } from "@/components/launchpad/form-fields";
import { TaskDialog } from "./task-dialog";
import { parseRecipients, invalidRecipients } from "@/lib/launchpad/recipients";
import { issuedSummary } from "@/lib/launchpad/task-progress";
import { capacity, validitySentence } from "@/lib/launchpad/ticketing/event";
import { maxSupplyFor, validityError } from "@/lib/launchpad/issuance-form";
import { LAUNCHPAD } from "@/lib/launchpad/services";
import type { LaunchpadRun } from "@medialane/sdk";
import { executeTicketingRun, describeTicketingEvent, ticketingApi } from "@/lib/launchpad/ticketing/executor";
import { existingChoice, ticketTerms, ticketingRunSpec, type GroupChoice } from "@/lib/launchpad/ticketing/spec";

export function IpTicketingTask() {
  const router = useRouter();
  const pathname = usePathname();
  const runParam = useSearchParams().get("run");
  const { address, signer, hasWallet } = useWalletNativeSession();
  const { account, refresh } = usePortalSession();
  const client = useRunsClient();

  const groupState = useGroupChoice<GroupChoice, CollectionOption>(existingChoice);
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const art = useArtwork();
  const artwork = art.artwork;
  const [validFrom, setValidFrom] = useState("");
  const [validUntil, setValidUntil] = useState("");
  const [supply, setSupply] = useState("");
  const [recipientList, setRecipientList] = useState("");
  const [terms, setTerms] = useState(ticketTerms);

  const [run, setRun] = useState<LaunchpadRun | null>(null);
  const [missing, setMissing] = useState<string[]>([]);
  const { phase, detail: progress, error, busy, execute: runWith, save: saveWith, fail, clearError, close } = useRunExecution({
    client,
    signer,
    address,
    describe: describeTicketingEvent,
    onRun: setRun,
    onNeedsFiles: setMissing,
    onSuccess: () => {
      setRecipientList("");
      void refresh();
    },
  });
  const status = run?.status ?? "DRAFT";

  useEffect(() => {
    if (!runParam || run?.id === runParam) return;
    client
      .get(runParam)
      .then(setRun)
      .catch((e) => fail(e instanceof Error ? e.message : "Could not open this run.", "idle"));
  }, [runParam, run?.id, client, fail]);

  const recipients = parseRecipients(recipientList);
  const invalid = invalidRecipients(recipients);
  const windowError = validityError(validFrom, validUntil);

  const room = capacity(supply, recipients.length);
  const hasRun = recipients.length > 0;

  const group = groupState.choice;
  const imageProblem = groupState.mode === "new" ? collectionImageProblem(groupState.cover.artwork, artwork ? [artwork] : []) : null;
  const runFiles = new Map<string, File>([
    ...(group ? collectionFiles(group) : []),
    ...(artwork ? [[artwork.name, artwork] as [string, File]] : []),
  ]);

  function chooseArtwork(file: File | undefined) {
    if (art.choose(file)) setMissing([]);
  }

  const ready =
    Boolean(address) &&
    group !== null &&
    !imageProblem &&
    name.trim().length > 0 &&
    recipients.length > 0 &&
    invalid.length === 0 &&
    maxSupplyFor(recipients.length, supply) !== null &&
    !windowError;

  const save = () =>
    group
      ? saveWith(async () => {
          const spec = ticketingRunSpec({
            collection: group,
            name,
            description,
            artwork,
            validFrom,
            validUntil,
            supply,
            recipients: recipients.map((r) => r.value),
            terms,
          });
          const saved =
            run?.status === "DRAFT" ? await client.update(run.id, spec) : await client.create(LAUNCHPAD.ticketing.run, spec);
          router.replace(`${pathname}?run=${saved.id}`);
          return saved;
        })
      : undefined;

  function execute(target: LaunchpadRun) {
    setMissing([]);
    return runWith(target, ({ deps, emit }) =>
      executeTicketingRun(
        target.id,
        {
          ...deps,
          client: ticketingApi(client),
          files: runFiles,
          userAddress: address!,
          collectionBase: client.runCollectionBase,
          tierBase: client.runTierBase,
          batchBase: client.runBatchBase,
        },
        emit,
      ),
    );
  }

  async function cancel() {
    if (!run) return;
    try {
      setRun(await client.cancel(run.id));
      refresh();
    } catch (e) {
      fail(e instanceof Error ? e.message : "Could not cancel this run.", "idle");
    }
  }

  function startOver() {
    setRun(null);
    setMissing([]);
    clearError();
    router.replace(pathname);
  }

  if (!hasWallet) {
    return (
      <main className="container mx-auto max-w-2xl px-4 py-24 text-center">
        <h1 className="text-2xl font-bold tracking-tight">IP Ticketing</h1>
        <p className="mt-3 text-sm text-muted-foreground">
          Sign in to create tickets and distribute them to a list of people.
        </p>
        <Button asChild className="mt-5">
          <Link href="/connect">Sign in</Link>
        </Button>
      </main>
    );
  }

  return (
    <>
      <TaskDialog
        open={phase !== "idle"}
        title="Issuing tickets"
        phase={phase}
        detail={progress}
        error={error}
        successLine={issuedSummary(recipientCount(run), "recipient")}
        onClose={close}
      />

      <div className="mx-auto max-w-[110rem] px-4 pt-16 pb-16 sm:px-6 sm:pt-20 lg:px-10">
        <div className="flex flex-wrap items-end justify-between gap-4 border-b border-border pb-5">
          <div>
            <Link
              href="/launchpad"
              className="inline-flex items-center gap-1.5 text-muted-foreground transition-colors hover:text-foreground"
            >
              <ArrowLeft className="h-4 w-4" />
              Launchpad
            </Link>
            <ServiceHeader
              bare
              className="mt-2"
              icon={<Ticket className="h-4 w-4 text-white" />}
              title="IP Ticketing"
              subtitle="Create a ticket and send it to a list of recipients."
            />
          </div>
          <p className="text-muted-foreground">
            {validitySentence(validFrom, validUntil)}
            {hasRun
              ? ` · ${room.exists.toLocaleString()} exist · ${room.issuingNow.toLocaleString()} going out`
              : ""}
          </p>
        </div>

        <div className="grid gap-x-10 gap-y-10 pt-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
          <div className="space-y-8">
            <section className="space-y-4">
              <h2 className="font-semibold">Ticket</h2>

              <Field label="Artwork">
                <ArtworkDrop
                  preview={art.preview}
                  onChoose={chooseArtwork}
                  disabled={busy}
                  className="rounded-xl bg-foreground/[0.04] transition-colors hover:bg-foreground/[0.07]"
                  imageClassName="rounded-xl"
                />
              </Field>

              <Field label="Name">
                <Input
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="General admission"
                  className="h-11"
                  disabled={busy}
                />
              </Field>

              <Field label="Description">
                <Textarea
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="What it admits, when, and where"
                  rows={3}
                  disabled={busy}
                />
              </Field>
              {art.error ? <p className="text-destructive">{art.error}</p> : null}
            </section>

            <section className="space-y-4">
              <h2 className="font-semibold">Validity</h2>
              <div className="space-y-3">
                <Field label="From">
                  <Input
                    type="datetime-local"
                    value={validFrom}
                    onChange={(e) => setValidFrom(e.target.value)}
                    className="h-11"
                    disabled={busy}
                  />
                </Field>
                <Field label="Until">
                  <Input
                    type="datetime-local"
                    value={validUntil}
                    onChange={(e) => setValidUntil(e.target.value)}
                    className="h-11"
                    disabled={busy}
                  />
                </Field>
              </div>
              {windowError ? (
                <p className="text-destructive">{windowError}</p>
              ) : (
                <p className="text-muted-foreground">{validitySentence(validFrom, validUntil)}.</p>
              )}
            </section>

            <section className="space-y-4">
              <h2 className="font-semibold">Supply</h2>
              <Field label="How many">
                <Input
                  type="number"
                  min={recipients.length || 1}
                  value={supply}
                  onChange={(e) => setSupply(e.target.value)}
                  placeholder={recipients.length ? String(recipients.length) : "100"}
                  className="h-11"
                  disabled={busy}
                />
              </Field>
              <div>
                {!hasRun ? (
                  <p className="text-muted-foreground">Left empty, it matches the recipient list.</p>
                ) : room.shortBy > 0 ? (
                  <p className="text-destructive">
                    {room.shortBy.toLocaleString()} more {room.shortBy === 1 ? "ticket" : "tickets"} needed
                    to cover the list.
                  </p>
                ) : (
                  <p className="text-muted-foreground">
                    {room.issuingNow.toLocaleString()} of {room.exists.toLocaleString()} going out now.
                  </p>
                )}
              </div>
            </section>

            <LicensingTerms terms={terms} onChange={setTerms} note="Recorded with the ticket. The royalty applies when a holder resells it." disabled={busy} />
          </div>

          <div className="space-y-8">
            <RecipientsSection heading="Recipients" noun="recipient" value={recipientList} onChange={setRecipientList} disabled={busy} />

            <GroupSection
              heading="Group"
              words={{
                existing: "One of my groups",
                fresh: "A new group",
                nameLabel: "Group name",
                namePlaceholder: "Summer series",
                symbolPlaceholder: "SUMMER",
              }}
              group={groupState}
              imageProblem={imageProblem}
              serviceId={LAUNCHPAD.ticketing.collections}
              owner={address ?? ""}
              disabled={busy}
              inputClassName="h-11"
            />

            {status === "DRAFT" ? (
              <section className="space-y-4">
                <div className="flex flex-wrap items-center gap-3 pt-1">
                  <Button onClick={save} disabled={!ready || busy} size="lg" className="h-12">
                    {busy ? (
                      <>
                        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                        Working
                      </>
                    ) : (
                      <>
                        <Users className="mr-2 h-4 w-4" />
                        {run ? "Save changes" : "Save and review"}
                      </>
                    )}
                  </Button>
                  {!address ? <span className="text-muted-foreground">Sign in to issue.</span> : null}
                </div>

                {run?.status === "DRAFT" && run.quote ? (
                  <CheckoutPanel
                    run={run}
                    quote={run.quote}
                    balance={account?.creditBalance}
                    signer={signer}
                    client={client}
                    onPaid={(paid) => {
                      refresh();
                      void execute(paid);
                    }}
                  />
                ) : null}
              </section>
            ) : null}

            {run && (status === "PAID" || status === "RUNNING") ? (
              <PaidRunSection
                run={run}
                unit="ticket"
                missing={missing}
                busy={busy}
                onContinue={() => execute(run)}
                onCancel={cancel}
                buttonClassName="h-12"
              />
            ) : null}

            {run && (status === "COMPLETED" || status === "CANCELLED") ? (
              <ClosedRunSection run={run} noun="recipient" onStartOver={startOver} />
            ) : null}

            {error && phase === "idle" ? <p className="text-destructive">{error}</p> : null}
          </div>
        </div>
      </div>
    </>
  );
}
