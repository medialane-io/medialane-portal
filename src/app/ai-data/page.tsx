import type { Metadata } from "next";
import type { CSSProperties } from "react";
import { Bot, BrainCircuit, Camera, GraduationCap, Layers, MonitorSmartphone, Music, Newspaper, Search } from "lucide-react";
import { Heading, TextLink } from "@/components/site/content";
import { AsideHeader, IconCard, NextStep, Page, PlainTerms, Questions, Steps, UseCases, Wide, type Hue } from "@/components/site/visuals";
import { buildSocialMetadata, canonical } from "@/lib/seo";
import { CONSUMER_APP_URL } from "@/lib/site";

const title = "Data for AI training";
const description =
  "Rights holders decide whether AI may use their work. AI teams get training data whose origin, license and permissions are documented item by item.";

export const metadata: Metadata = {
  title,
  description,
  alternates: canonical("/ai-data"),
  ...buildSocialMetadata({ title, description, imageAlt: title }),
};

const hueVar = (hue: Hue) => ({ "--h": `var(--brand-${hue})` }) as CSSProperties;

const SAMPLE = [
  { label: "Work", value: "Harbour at dawn, photograph" },
  { label: "Creator", value: "Registered author's wallet" },
  { label: "Created", value: "Timestamp on a public blockchain" },
  { label: "License", value: "CC BY-NC · Attribution required" },
  { label: "Territory", value: "Worldwide" },
];

const POLICIES: { name: string; hue: Hue; meaning: string; fits: string }[] = [
  {
    name: "Allowed",
    hue: "blue",
    meaning: "AI systems may use the work, for training and for any other AI purpose, within the terms of its license.",
    fits: "Open archives, public datasets, works released for reuse.",
  },
  {
    name: "Training Only",
    hue: "purple",
    meaning: "The work may be used to train AI models, and for no other AI use, such as reproducing it in generated output.",
    fits: "Catalogs licensed to model builders under agreed terms.",
  },
  {
    name: "Not Allowed",
    hue: "rose",
    meaning: "AI systems may not use the work. The refusal is on public record from the moment the work is registered.",
    fits: "Premium content, unreleased work, sensitive material.",
  },
];

const SIDES: { title: string; hue: Hue; points: string[] }[] = [
  {
    title: "For rights holders",
    hue: "blue",
    points: [
      "State an AI policy on every work, or on a whole collection at once.",
      "Keep a public, timestamped record of what was allowed and when.",
      "Offer catalogs for training on their own terms, and sell licenses directly.",
      "Receive payment for licenses straight to the owner's wallet.",
    ],
  },
  {
    title: "For AI teams",
    hue: "purple",
    points: [
      "Read the creator, date, license and AI policy of every item before using it.",
      "Search for works by their terms, and leave out anything not allowed.",
      "Keep documented provenance for each item in a training set.",
      "Buy licenses for restricted works, with the agreement on record.",
    ],
  },
];

const RECORD_FIELDS = [
  { label: "Creator", value: "The wallet that registered the work, the public identity of its author or rights holder." },
  { label: "Creation date", value: "When the work was registered, timestamped by a public blockchain." },
  { label: "License", value: "The license type and its terms: commercial use, adaptations, attribution and territory." },
  { label: "AI policy", value: "Allowed, Training Only or Not Allowed, set when the work is registered." },
  { label: "Origin", value: "For a remix or derivative, the original work it comes from." },
  { label: "File and metadata", value: "Stored on decentralized storage and addressed by content, so neither can change unnoticed." },
];

const USES = [
  { icon: Newspaper, hue: "blue" as const, title: "Publishers and media archives", description: "Offer an archive for training under clear terms, or mark it as not available to AI." },
  { icon: Camera, hue: "purple" as const, title: "Photo and stock libraries", description: "Set an AI policy per image or per collection, and license training use separately." },
  { icon: Music, hue: "maeve" as const, title: "Music catalogs", description: "Record whether recordings and compositions may train AI models, with proof of when it was set." },
  { icon: BrainCircuit, hue: "rose" as const, title: "AI labs and model builders", description: "Assemble training sets from items whose permissions are on record, and keep the provenance." },
  { icon: GraduationCap, hue: "orange" as const, title: "Research institutions", description: "Publish datasets with their license and AI policy, so others can reuse them with confidence." },
  { icon: Bot, hue: "blue" as const, title: "AI agent builders", description: "Let agents check a work's terms before using it, and pay for licenses on their own." },
];

const STEPS = [
  { title: "Register", description: "The rights holder registers each work or a whole catalog, with its license and AI policy." },
  { title: "Fix the terms", description: "The policy is written into the work's record when it is created, and cannot be changed afterwards." },
  { title: "Discover", description: "AI teams and agents read the terms through the API, or search for works by their policy." },
  { title: "License", description: "They use what is allowed, or buy the work or a license to it, with payment straight to the owner." },
];

const QUESTIONS = [
  {
    question: "Does an AI policy stop a work from being scraped?",
    answer: (
      <p>
        No technology can stop a public file from being copied. The policy is a public, timestamped statement of what the owner allowed, which AI teams can check
        before training and which serves as evidence of the terms if they are ignored.
      </p>
    ),
  },
  {
    question: "Can one policy cover a whole catalog?",
    answer: (
      <p>
        Yes. A policy can be set per work or for a collection, and <TextLink href="/launchpad/data-tokenization">Data Tokenization</TextLink> registers a whole
        catalog under one license and one AI policy.
      </p>
    ),
  },
  {
    question: "Can the policy be changed later?",
    answer: <p>The policy is fixed once the work is registered. To offer different terms, the owner registers a new version, and the original stays on record.</p>,
  },
  {
    question: "How do AI teams access the information?",
    answer: (
      <p>
        Through the public API, paid per call with credits. AI agents can sign in and pay for calls on their own, as described on{" "}
        <TextLink href="/agents">AI agents</TextLink>.
      </p>
    ),
  },
];

export default function AiDataPage() {
  return (
    <Page>
      <AsideHeader
        title={title}
        description={description}
        actions={[
          { label: "Register a dataset", href: "/launchpad/data-tokenization" },
          { label: "For AI agents", href: "/agents" },
        ]}
        aside={
          <div className="scene-hero on-dark w-full max-w-[32rem] rounded-[1.75rem] p-7 sm:p-9">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-white/60">Record of one item</p>
            <dl className="mt-6 space-y-4">
              {SAMPLE.map((row) => (
                <div key={row.label} className="grid grid-cols-[6.5rem_minmax(0,1fr)] gap-4 text-[0.9375rem]">
                  <dt className="text-white/60">{row.label}</dt>
                  <dd className="font-medium text-white">{row.value}</dd>
                </div>
              ))}
              <div className="grid grid-cols-[6.5rem_minmax(0,1fr)] items-center gap-4 text-[0.9375rem]">
                <dt className="text-white/60">AI policy</dt>
                <dd>
                  <span style={hueVar("purple")} className="chip">
                    Training Only
                  </span>
                </dd>
              </div>
            </dl>
          </div>
        }
      />

      <PlainTerms title="Why AI needs licensed data">
        <p>
          AI models learn from enormous amounts of text, images, audio and video, usually collected without knowing who made each item or whether its use was
          allowed. Rights holders lose control of their work, and AI companies carry the legal and reputational risk.
        </p>
        <p>
          <strong>When every item carries its own AI policy, both sides can see the terms before training starts.</strong> Rights holders set them once, and AI
          teams read them through software, item by item.
        </p>
      </PlainTerms>

      <Wide className="space-y-10">
        <Heading title="Three AI policies">Every registered work carries exactly one, alongside its license.</Heading>
        <div className="grid gap-5 md:grid-cols-3">
          {POLICIES.map((policy) => (
            <article key={policy.name} style={hueVar(policy.hue)} className="surface flex flex-col gap-5 p-7 sm:p-8">
              <span className="chip self-start text-[0.9375rem]">{policy.name}</span>
              <p className="text-pretty text-[0.9375rem] leading-relaxed text-foreground/75">{policy.meaning}</p>
              <p className="mt-auto text-sm leading-relaxed text-foreground/55">
                <span className="font-semibold text-foreground/75">Suits </span>
                {policy.fits.charAt(0).toLowerCase() + policy.fits.slice(1)}
              </p>
            </article>
          ))}
        </div>
      </Wide>

      <Wide className="space-y-10">
        <Heading title="Value on both sides">The same record serves the people who own the data and the people who train on it.</Heading>
        <div className="grid gap-5 md:grid-cols-2">
          {SIDES.map((side) => (
            <section key={side.title} style={hueVar(side.hue)} className="surface p-7 sm:p-9">
              <h3 className="font-display text-2xl font-semibold text-foreground">{side.title}</h3>
              <ul className="mt-6 space-y-3.5">
                {side.points.map((point) => (
                  <li key={point} className="flex gap-3 text-[0.9375rem] leading-relaxed text-foreground/75">
                    <span aria-hidden className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[hsl(var(--h))]" />
                    {point}
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      </Wide>

      <Wide className="space-y-10">
        <Heading title="What every item records">
          Anyone assembling training data can check these fields for each item, on the <TextLink href="/lookup">asset lookup</TextLink> or through the API.
        </Heading>
        <dl className="surface grid gap-x-12 gap-y-7 p-7 sm:grid-cols-2 sm:p-10 lg:grid-cols-3">
          {RECORD_FIELDS.map((field) => (
            <div key={field.label}>
              <dt className="font-display text-lg font-semibold text-foreground">{field.label}</dt>
              <dd className="mt-1.5 text-pretty text-[0.9375rem] leading-relaxed text-foreground/70">{field.value}</dd>
            </div>
          ))}
        </dl>
      </Wide>

      <UseCases title="Who uses it" items={USES} />

      <Wide className="space-y-10">
        <Heading title="How it works" />
        <Steps steps={STEPS} />
      </Wide>

      <Wide className="space-y-10">
        <Heading title="Ways to offer and read data" />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          <IconCard
            icon={Layers}
            hue="blue"
            title="Data Tokenization"
            href="/launchpad/data-tokenization"
            description="Turns a whole catalog or dataset into digital assets in one operation, with one license and AI policy for the batch."
          />
          <IconCard icon={MonitorSmartphone} hue="purple" title="medialane.io" href={CONSUMER_APP_URL} description="Register single works and collections from a browser, with an AI policy on each." />
          <IconCard icon={Search} hue="maeve" title="API and SDK" href="/developers" description="Search works by license and AI policy, and filter training sets inside existing data pipelines." />
          <IconCard icon={Bot} hue="orange" title="AI agents" href="/agents" description="Agents read terms, pay per call with their own credits and buy licenses without a human in the loop." />
        </div>
      </Wide>

      <Questions items={QUESTIONS} />

      <NextStep
        title="Put AI terms on record"
        description="Register a dataset on the Launchpad, or talk to the team about licensing a catalog for AI training."
        actions={[
          { label: "Register a dataset", href: "/launchpad/data-tokenization" },
          { label: "Contact the team", href: "/contact" },
        ]}
      />
    </Page>
  );
}
