"use client";

import { useMemo, useState } from "react";
import { Database, FileCheck2, Scale, Users } from "lucide-react";
import { useGroupChoice } from "@/hooks/use-group-choice";
import { useLaunchpadRun } from "@/hooks/use-launchpad-run";
import { LAUNCHPAD_ABOUT } from "@/lib/launchpad/about";
import { collectionFiles, collectionImageProblem } from "@/lib/launchpad/collection-choice";
import { describeRunEvent, executeRun, type RunEvent } from "@/lib/launchpad/data-tokenization/executor";
import { readManifest } from "@/lib/launchpad/data-tokenization/manifest";
import { defaultTerms, runSpec, type CollectionChoice } from "@/lib/launchpad/data-tokenization/spec";
import { invalidRecipients, parseRecipients } from "@/lib/launchpad/recipients";
import { runSizeProblem } from "@/lib/launchpad/run-size";
import { LAUNCHPAD } from "@/lib/launchpad/services";
import type { CollectionOption } from "./collection-picker";
import { CatalogSection } from "./data-tokenization/catalog-section";
import { GroupSection } from "./group-section";
import { LaunchpadForm } from "./launchpad-form";
import { LicensingTerms } from "./licensing-terms";
import { RecipientsSection } from "./recipients-section";

const WORDS = {
  title: LAUNCHPAD.dataTokenization.label,
  subtitle: "Register a catalog in your own collection, with license terms recorded for each item.",
  working: "Creating your items",
  unit: "item",
  done: "created",
};

const INCLUDED = [
  { icon: FileCheck2, title: "Authorship", desc: "The author and date are recorded with every item." },
  { icon: Scale, title: "License terms", desc: "Each item carries its license and AI policy." },
  { icon: Users, title: "Recipients", desc: "Items can be created in your wallet or sent to a list of people." },
];

const COLLECTION_WORDS = {
  existing: "One of my collections",
  fresh: "A new collection",
  nameLabel: "Collection name",
  namePlaceholder: "Research archive",
  symbolPlaceholder: "ARCH",
};

const existingCollection = (c: CollectionOption): CollectionChoice | null =>
  c.collectionId ? { kind: "existing", collectionId: c.collectionId, contractAddress: c.contractAddress } : null;

export function DataTokenizationTask() {
  const group = useGroupChoice<CollectionChoice, CollectionOption>(existingCollection);
  const [terms, setTerms] = useState(defaultTerms);
  const [csv, setCsv] = useState<{ name: string; text: string } | null>(null);
  const [files, setFiles] = useState<File[]>([]);
  const [recipientList, setRecipientList] = useState("");

  const collection = group.choice;
  const task = useLaunchpadRun<RunEvent>({
    service: LAUNCHPAD.dataTokenization.run,
    describe: describeRunEvent,
    files: new Map([...(collection ? collectionFiles(collection) : []), ...files.map((f) => [f.name, f] as [string, File])]),
    execute: (run, { deps, emit, client, userAddress, files }) =>
      executeRun(run.id, { ...deps, client, files, userAddress, batchBase: client.runBatchBase, collectionBase: client.runCollectionBase }, emit),
  });
  const { busy } = task;

  const manifest = useMemo(() => (csv ? readManifest(csv.text, files) : null), [csv, files]);
  const recipients = parseRecipients(recipientList);
  const imageProblem = group.mode === "new" ? collectionImageProblem(group.cover.artwork, files) : null;
  const sizeProblem = manifest ? runSizeProblem(manifest.items.length, recipients.length) : null;
  const canSave =
    Boolean(task.address) &&
    collection !== null &&
    !imageProblem &&
    !sizeProblem &&
    manifest !== null &&
    manifest.items.length > 0 &&
    manifest.problems.length === 0 &&
    invalidRecipients(recipients).length === 0;

  async function attach(list: FileList | null) {
    const incoming = [...(list ?? [])];
    const catalog = incoming.find((f) => f.name.toLowerCase().endsWith(".csv"));
    if (catalog) setCsv({ name: catalog.name, text: await catalog.text() });
    const media = incoming.filter((f) => f !== catalog);
    if (media.length > 0) setFiles((current) => [...current.filter((f) => !media.some((m) => m.name === f.name)), ...media]);
  }

  function save() {
    if (!collection || !manifest) return;
    void task.save(
      runSpec(
        collection,
        terms,
        manifest.items,
        recipients.map((r) => r.value),
      ),
    );
  }

  return (
    <LaunchpadForm
      task={task}
      words={WORDS}
      icon={Database}
      included={INCLUDED}
      steps={LAUNCHPAD_ABOUT.dataTokenization.steps}
      canSave={canSave}
      onSave={save}
      onStartOver={() => {
        setCsv(null);
        setFiles([]);
        setRecipientList("");
      }}
    >
      <GroupSection
        heading="Collection"
        words={COLLECTION_WORDS}
        group={group}
        imageProblem={imageProblem}
        serviceId={LAUNCHPAD.dataTokenization.collections}
        owner={task.address ?? ""}
        disabled={busy}
      />

      <CatalogSection manifest={manifest} csvName={csv?.name ?? null} fileCount={files.length} onFiles={attach} disabled={busy} />

      <RecipientsSection
        heading="Recipients (optional)"
        note="Leave it empty to receive the items in your own wallet. With a list, every recipient receives each item."
        value={recipientList}
        onChange={setRecipientList}
        problem={sizeProblem}
        disabled={busy}
      />

      <LicensingTerms terms={terms} onChange={setTerms} note="Recorded with every item in the catalog." disabled={busy} />
    </LaunchpadForm>
  );
}
