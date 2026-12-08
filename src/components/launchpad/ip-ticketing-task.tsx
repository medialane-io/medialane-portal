"use client";

import { useState } from "react";
import { CalendarDays, Layers, Ticket, Wallet } from "lucide-react";
import { Input } from "@medialane/ui/input";
import { Textarea } from "@medialane/ui/textarea";
import { Field } from "@/components/launchpad/form-fields";
import { useArtwork } from "@/hooks/use-artwork";
import { useGroupChoice } from "@/hooks/use-group-choice";
import { useLaunchpadRun } from "@/hooks/use-launchpad-run";
import { LAUNCHPAD_ABOUT } from "@/lib/launchpad/about";
import { collectionFiles, collectionImageProblem } from "@/lib/launchpad/collection-choice";
import { maxSupplyFor, validityError } from "@/lib/launchpad/issuance-form";
import { invalidRecipients, parseRecipients } from "@/lib/launchpad/recipients";
import { runSizeProblem } from "@/lib/launchpad/run-size";
import { LAUNCHPAD } from "@/lib/launchpad/services";
import { capacity, validitySentence } from "@/lib/launchpad/ticketing/event";
import { describeTicketingEvent, executeTicketingRun, ticketingApi, type TicketingEvent } from "@/lib/launchpad/ticketing/executor";
import { existingChoice, ticketTerms, ticketingRunSpec, type GroupChoice } from "@/lib/launchpad/ticketing/spec";
import { ArtworkDrop } from "./artwork-drop";
import type { CollectionOption } from "./collection-picker";
import { GroupSection } from "./group-section";
import { LaunchpadForm } from "./launchpad-form";
import { LicensingTerms } from "./licensing-terms";
import { RecipientsSection } from "./recipients-section";

const WORDS = {
  title: LAUNCHPAD.ticketing.label,
  subtitle: "Create a ticket and send it to a list of recipients.",
  working: "Issuing tickets",
  unit: "ticket",
  done: "issued",
};

const INCLUDED = [
  { icon: CalendarDays, title: "Validity dates", desc: "The ticket's page shows whether it is upcoming, happening now or ended." },
  { icon: Wallet, title: "Wallets", desc: "One is created for any recipient who needs it." },
  { icon: Layers, title: "Groups", desc: "A group can hold the tickets for later events too." },
];

const GROUP_WORDS = {
  existing: "One of my groups",
  fresh: "A new group",
  nameLabel: "Group name",
  namePlaceholder: "Summer series",
  symbolPlaceholder: "SUMMER",
};

function supplyNote(supply: string, recipients: number): { text: string; problem: boolean } {
  if (recipients === 0) return { text: "Left empty, it matches the recipient list.", problem: false };
  const room = capacity(supply, recipients);
  if (room.shortBy > 0) {
    return { text: `${room.shortBy.toLocaleString("en-US")} more ${room.shortBy === 1 ? "ticket is" : "tickets are"} needed to cover the list.`, problem: true };
  }
  return { text: `${room.issuingNow.toLocaleString("en-US")} of ${room.exists.toLocaleString("en-US")} will be sent in this run.`, problem: false };
}

export function IpTicketingTask() {
  const group = useGroupChoice<GroupChoice, CollectionOption>(existingChoice);
  const art = useArtwork();
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [validFrom, setValidFrom] = useState("");
  const [validUntil, setValidUntil] = useState("");
  const [supply, setSupply] = useState("");
  const [recipientList, setRecipientList] = useState("");
  const [terms, setTerms] = useState(ticketTerms);

  const collection = group.choice;
  const artwork = art.artwork;
  const task = useLaunchpadRun<TicketingEvent>({
    service: LAUNCHPAD.ticketing.run,
    describe: describeTicketingEvent,
    files: new Map([...(collection ? collectionFiles(collection) : []), ...(artwork ? [[artwork.name, artwork] as [string, File]] : [])]),
    execute: (run, { deps, emit, client, userAddress, files }) =>
      executeTicketingRun(
        run.id,
        {
          ...deps,
          client: ticketingApi(client),
          files,
          userAddress,
          collectionBase: client.runCollectionBase,
          tierBase: client.runTierBase,
          batchBase: client.runBatchBase,
        },
        emit,
      ),
  });
  const { busy } = task;

  const recipients = parseRecipients(recipientList);
  const datesProblem = validityError(validFrom, validUntil);
  const imageProblem = group.mode === "new" ? collectionImageProblem(group.cover.artwork, artwork ? [artwork] : []) : null;
  const supplyText = supplyNote(supply, recipients.length);
  const sizeProblem = runSizeProblem(1, recipients.length);
  const canSave =
    Boolean(task.address) &&
    collection !== null &&
    !imageProblem &&
    !sizeProblem &&
    name.trim().length > 0 &&
    recipients.length > 0 &&
    invalidRecipients(recipients).length === 0 &&
    maxSupplyFor(recipients.length, supply) !== null &&
    !datesProblem;

  function save() {
    if (!collection) return;
    void task.save(
      ticketingRunSpec({ collection, name, description, artwork, validFrom, validUntil, supply, recipients: recipients.map((r) => r.value), terms }),
    );
  }

  return (
    <LaunchpadForm
      task={task}
      words={WORDS}
      icon={Ticket}
      included={INCLUDED}
      steps={LAUNCHPAD_ABOUT.ticketing.steps}
      canSave={canSave}
      onSave={save}
      onStartOver={() => setRecipientList("")}
    >
      <section className="space-y-4">
        <h2 className="text-lg font-semibold">Ticket</h2>
        <div className="flex flex-col gap-4 sm:flex-row">
          <ArtworkDrop preview={art.preview} onChoose={art.choose} disabled={busy} />
          <div className="flex-1 space-y-4">
            <Field label="Name">
              <Input value={name} onChange={(e) => setName(e.target.value)} placeholder="General admission" disabled={busy} />
            </Field>
            <Field label="Description">
              <Textarea value={description} onChange={(e) => setDescription(e.target.value)} placeholder="What it admits, when, and where" rows={3} disabled={busy} />
            </Field>
          </div>
        </div>
        {art.error ? <p className="text-destructive">{art.error}</p> : null}
      </section>

      <section className="space-y-4">
        <h2 className="text-lg font-semibold">Dates and supply</h2>
        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Valid from">
            <Input type="datetime-local" value={validFrom} onChange={(e) => setValidFrom(e.target.value)} disabled={busy} />
          </Field>
          <Field label="Valid until">
            <Input type="datetime-local" value={validUntil} onChange={(e) => setValidUntil(e.target.value)} disabled={busy} />
          </Field>
        </div>
        <p className={datesProblem ? "text-destructive" : "text-muted-foreground"}>{datesProblem ?? `${validitySentence(validFrom, validUntil)}.`}</p>
        <Field label="Number of tickets">
          <Input
            type="number"
            min={recipients.length || 1}
            value={supply}
            onChange={(e) => setSupply(e.target.value)}
            placeholder={recipients.length ? String(recipients.length) : "100"}
            disabled={busy}
          />
        </Field>
        <p className={supplyText.problem ? "text-destructive" : "text-muted-foreground"}>{supplyText.text}</p>
      </section>

      <RecipientsSection value={recipientList} onChange={setRecipientList} problem={sizeProblem} disabled={busy} />

      <GroupSection
        heading="Group"
        words={GROUP_WORDS}
        group={group}
        imageProblem={imageProblem}
        serviceId={LAUNCHPAD.ticketing.collections}
        owner={task.address ?? ""}
        disabled={busy}
      />

      <LicensingTerms terms={terms} onChange={setTerms} note="Recorded with the ticket. The royalty applies when a holder resells it." disabled={busy} />
    </LaunchpadForm>
  );
}
