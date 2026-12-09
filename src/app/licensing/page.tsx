import type { Metadata } from "next";
import { CodeSample } from "@/components/site/code-sample";
import { Heading, Split, Table, Text } from "@/components/site/content";
import { Chips, ImageCard, LeftHeader, Page, Wide } from "@/components/site/visuals";
import { buildSocialMetadata, canonical } from "@/lib/seo";

const title = "Content licensing";
const description = "Each asset carries its license terms, chosen from 11 presets or written by the owner, in a format any marketplace or AI agent can read.";

export const metadata: Metadata = {
  title,
  description,
  alternates: canonical("/licensing"),
  ...buildSocialMetadata({ title, description, imageAlt: title }),
};

const PRESETS = [
  ["CC BY-SA (default)", "Yes", "Share-alike", "Required"],
  ["CC BY", "Yes", "Allowed", "Required"],
  ["CC BY-NC", "No", "Allowed", "Required"],
  ["CC BY-ND", "Yes", "Not allowed", "Required"],
  ["CC BY-NC-SA", "No", "Share-alike", "Required"],
  ["CC BY-NC-ND", "No", "Not allowed", "Required"],
  ["CC0", "Yes", "Allowed", "Not required"],
  ["MIT", "Yes", "Allowed", "Required"],
  ["Apache 2.0", "Yes", "Allowed", "Required"],
  ["All Rights Reserved", "No", "Not allowed", "Required"],
  ["Custom", "Set by the owner", "Set by the owner", "Set by the owner"],
];

const PRESET_NAMES = PRESETS.map(([name]) => name!.replace(" (default)", ""));
const REGIONS = ["Worldwide", "North America", "Europe", "Asia-Pacific", "Latin America", "Middle East and Africa"];

const BADGE: Record<string, string> = {
  Yes: "bg-brand-blue/12 text-[hsl(var(--brand-blue))]",
  Allowed: "bg-brand-blue/12 text-[hsl(var(--brand-blue))]",
  "Not required": "bg-brand-blue/12 text-[hsl(var(--brand-blue))]",
  "Share-alike": "bg-brand-purple/12 text-[hsl(var(--brand-purple))]",
  Required: "bg-brand-purple/12 text-[hsl(var(--brand-purple))]",
  No: "bg-brand-rose/12 text-[hsl(var(--brand-rose))]",
  "Not allowed": "bg-brand-rose/12 text-[hsl(var(--brand-rose))]",
};

const badge = (value: string) =>
  BADGE[value] ? (
    <span key={value} className={`inline-flex rounded-full px-2.5 py-0.5 text-sm font-medium ${BADGE[value]}`}>
      {value}
    </span>
  ) : (
    value
  );

const ATTRIBUTES = [
  {
    label: "Metadata",
    code: `"attributes": [
  { "trait_type": "License", "value": "CC BY-SA" },
  { "trait_type": "Commercial Use", "value": "Yes" },
  { "trait_type": "Derivatives", "value": "Share-Alike" },
  { "trait_type": "Attribution", "value": "Required" },
  { "trait_type": "Territory", "value": "Worldwide" },
  { "trait_type": "AI Policy", "value": "Allowed" },
  { "trait_type": "Royalty", "value": "5%" }
]`,
  },
];

export default function LicensingPage() {
  return (
    <Page>
      <LeftHeader title={title} description={description}>
        <Chips items={PRESET_NAMES} hue="purple" label="License presets" />
      </LeftHeader>

      <Wide className="space-y-9">
        <Heading title="License presets">Each asset carries one of these presets or custom terms.</Heading>
        <div className="panel p-4 sm:p-8">
          <Table head={["License", "Commercial use", "Derivatives", "Attribution"]} rows={PRESETS.map(([name, ...rest]) => [name, ...rest.map((value) => badge(value!))])} />
        </div>
      </Wide>

      <Wide>
        <Split title="Terms on every asset">
          <div className="space-y-6">
            <Text>
              <p>Each asset also states the territory its license covers, worldwide or one of five regions, along with its AI policy and its royalty.</p>
            </Text>
            <Chips items={REGIONS} hue="maeve" label="Territories" />
            <Text>
              <p>Owners can add exclusivity, a time limit, sublicensing rules, revocability and a link to their own legal text.</p>
            </Text>
          </div>
        </Split>
      </Wide>

      <Wide>
        <Split title="Readable by any software">
          <div className="space-y-8">
            <Text>
              <p>
                The terms are stored as standard metadata attributes. Marketplaces display this format, and any software can read it directly from the asset.
              </p>
            </Text>
            <CodeSample samples={ATTRIBUTES} />
          </div>
        </Split>
      </Wide>

      <Wide className="space-y-10">
        <Heading title="Licensing deals" />
        <div className="grid gap-5 lg:grid-cols-3">
          <ImageCard
            image="/img/music.webp"
            tall
            title="Remixes"
            description="Anyone can create a derivative of an asset. The derivative records its parent and, when the parent's license requires it, the original creator's attribution, so any work can be traced back through its derivatives to its origin."
          />
          <ImageCard
            image="/img/business.webp"
            tall
            title="License requests"
            description="Anyone can propose terms and a fee to an owner. When the owner accepts, the licensed work is created for the requester. Paid commercial licenses are agreed this way, and so is permission to build on a work marked no-derivatives."
          />
          <ImageCard
            image="/img/sponsorship.webp"
            tall
            title="Sponsorship"
            description="An owner can invite sponsorship bids on a work, or a sponsor can propose terms on any work. When a deal is accepted, the payment goes to the owner and the sponsor receives the license as an asset of its own. If the sponsor later resells it, the owner earns a royalty."
          />
        </div>
      </Wide>

      <Wide>
        <Split title="Enforcement">
          <Text>
            <p>The marketplace contracts pay royalties at sale. The other terms are recorded on the asset as evidence of what the owner granted.</p>
          </Text>
        </Split>
      </Wide>
    </Page>
  );
}
