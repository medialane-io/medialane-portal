"use client";

import { useState } from "react";
import { Award, Layers, ShieldCheck, Wallet } from "lucide-react";
import { Input } from "@medialane/ui/input";
import { Textarea } from "@medialane/ui/textarea";
import { Field } from "@/components/launchpad/form-fields";
import { useArtwork } from "@/hooks/use-artwork";
import { useGroupChoice } from "@/hooks/use-group-choice";
import { useLaunchpadRun } from "@/hooks/use-launchpad-run";
import { LAUNCHPAD_ABOUT } from "@/lib/launchpad/about";
import {
  certificateEmissionApi,
  describeCertificateEvent,
  executeCertificateEmissionRun,
  type CertificateEmissionEvent,
} from "@/lib/launchpad/certificate-emission/executor";
import { certificateEmissionRunSpec, defaultTerms, existingChoice, type GroupChoice } from "@/lib/launchpad/certificate-emission/spec";
import { collectionFiles, collectionImageProblem } from "@/lib/launchpad/collection-choice";
import { invalidRecipients, parseRecipients } from "@/lib/launchpad/recipients";
import { runSizeProblem } from "@/lib/launchpad/run-size";
import { LAUNCHPAD } from "@/lib/launchpad/services";
import { ArtworkDrop } from "./artwork-drop";
import type { CollectionOption } from "./collection-picker";
import { GroupSection } from "./group-section";
import { LaunchpadForm } from "./launchpad-form";
import { LicensingTerms } from "./licensing-terms";
import { RecipientsSection } from "./recipients-section";

const WORDS = {
  title: LAUNCHPAD.certificates.label,
  subtitle: "Create a certificate and issue it to a list of recipients.",
  working: "Issuing certificates",
  unit: "certificate",
  done: "issued",
};

const INCLUDED = [
  { icon: ShieldCheck, title: "Non-transferable", desc: "A certificate stays with the person it was issued to." },
  { icon: Wallet, title: "Wallets", desc: "One is created for any recipient who needs it." },
  { icon: Layers, title: "Collections", desc: "More people can be added to the same collection later." },
];

const COLLECTION_WORDS = {
  existing: "One of my collections",
  fresh: "A new collection",
  nameLabel: "Collection name",
  namePlaceholder: "Onboarding 2026",
  symbolPlaceholder: "ONB26",
};

export function CertificateEmissionTask() {
  const group = useGroupChoice<GroupChoice, CollectionOption>(existingChoice);
  const art = useArtwork();
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [recipientList, setRecipientList] = useState("");
  const [terms, setTerms] = useState(defaultTerms);

  const collection = group.choice;
  const artwork = art.artwork;
  const task = useLaunchpadRun<CertificateEmissionEvent>({
    service: LAUNCHPAD.certificates.run,
    describe: describeCertificateEvent,
    files: new Map([...(collection ? collectionFiles(collection) : []), ...(artwork ? [[artwork.name, artwork] as [string, File]] : [])]),
    execute: (run, { deps, emit, client, userAddress, files }) =>
      executeCertificateEmissionRun(
        run.id,
        {
          ...deps,
          client: certificateEmissionApi(client),
          files,
          userAddress,
          collectionBase: client.runCollectionBase,
          batchBase: client.runBatchBase,
        },
        emit,
      ),
  });
  const { busy } = task;

  const recipients = parseRecipients(recipientList);
  const imageProblem = group.mode === "new" ? collectionImageProblem(group.cover.artwork, artwork ? [artwork] : []) : null;
  const sizeProblem = runSizeProblem(1, recipients.length);
  const canSave =
    Boolean(task.address) &&
    collection !== null &&
    !imageProblem &&
    !sizeProblem &&
    name.trim().length > 0 &&
    recipients.length > 0 &&
    invalidRecipients(recipients).length === 0;

  function save() {
    if (!collection) return;
    void task.save(certificateEmissionRunSpec({ collection, name, description, artwork, recipients: recipients.map((r) => r.value), terms }));
  }

  return (
    <LaunchpadForm
      task={task}
      words={WORDS}
      icon={Award}
      included={INCLUDED}
      steps={LAUNCHPAD_ABOUT.certificates.steps}
      canSave={canSave}
      onSave={save}
      onStartOver={() => setRecipientList("")}
    >
      <GroupSection
        heading="Collection"
        words={COLLECTION_WORDS}
        group={group}
        imageProblem={imageProblem}
        serviceId={LAUNCHPAD.certificates.collections}
        owner={task.address ?? ""}
        disabled={busy}
      />

      <section className="space-y-4">
        <h2 className="text-lg font-semibold">Certificate</h2>
        <div className="flex flex-col gap-4 sm:flex-row">
          <ArtworkDrop preview={art.preview} onChoose={art.choose} disabled={busy} />
          <div className="flex-1 space-y-4">
            <Field label="Name">
              <Input value={name} onChange={(e) => setName(e.target.value)} placeholder="Course completion" disabled={busy} />
            </Field>
            <Field label="Description">
              <Textarea value={description} onChange={(e) => setDescription(e.target.value)} placeholder="What it certifies" rows={3} disabled={busy} />
            </Field>
          </div>
        </div>
        {art.error ? <p className="text-destructive">{art.error}</p> : null}
      </section>

      <RecipientsSection value={recipientList} onChange={setRecipientList} problem={sizeProblem} disabled={busy} />

      <LicensingTerms
        terms={terms}
        onChange={setTerms}
        note="These cover the certificate's artwork and text. The certificate stays with its recipient."
        disabled={busy}
      />
    </LaunchpadForm>
  );
}
