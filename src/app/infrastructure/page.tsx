import type { Metadata } from "next";
import {
  ArrowLeftRight,
  Bot,
  Code,
  Database,
  DoorOpen,
  EyeOff,
  HandCoins,
  Landmark,
  Lock,
  Percent,
  ShieldCheck,
  Vote,
  type LucideIcon,
} from "lucide-react";
import { Heading } from "@/components/site/content";
import { IconCard, Page, RaysHero, Wide, type Hue } from "@/components/site/visuals";
import { buildSocialMetadata, canonical } from "@/lib/seo";
import { DOCS_URL } from "@/lib/site";

const title = "Open infrastructure";
const description = "Medialane runs on Starknet with fixed, fee-free contracts and open-source code, governed by the Medialane DAO.";

export const metadata: Metadata = {
  title,
  description,
  alternates: canonical("/infrastructure"),
  ...buildSocialMetadata({ title, description, imageAlt: title }),
};

type Item = { icon: LucideIcon; title: string; description: string; href?: string };

const GROUPS: { title: string; hue: Hue; items: Item[] }[] = [
  {
    title: "Contracts and transactions",
    hue: "blue",
    items: [
      {
        icon: ShieldCheck,
        title: "Verified transactions",
        description:
          "Each transaction on Starknet is proven with a STARK proof and verified on Ethereum. These proofs work without a trusted setup and rely on hash functions considered resistant to quantum computers.",
      },
      { icon: DoorOpen, title: "Open access", description: "Anyone can create, list, buy or build on Medialane without asking permission." },
      { icon: Lock, title: "Fixed contracts", description: "The marketplace and factory contracts are fixed at deployment, with no administrator, so their rules stay as written." },
      { icon: Percent, title: "Fee-free contracts", description: "Medialane's contracts charge no fees, and registration runs on Mediolano, which is also free." },
      { icon: ArrowLeftRight, title: "Direct transfers", description: "Assets and payments move directly between users." },
    ],
  },
  {
    title: "Records and code",
    hue: "purple",
    items: [
      { icon: Database, title: "The chain as the record", description: "Medialane's database is built from the public chain and can be rebuilt from it at any time." },
      {
        icon: EyeOff,
        title: "Public records, minimal data",
        description: "Authorship, ownership and trade history are public because they prove ownership, and Medialane keeps as little personal data as it can.",
      },
      { icon: Bot, title: "AI agents", description: "Agents use the same API, prices and contracts as people." },
      {
        icon: Code,
        title: "Open source",
        description: "All contracts and apps are open source under the MIT license. The wallet contract is a GPL-3.0 fork of an account contract audited by ChainSecurity.",
        href: "https://github.com/medialane-io",
      },
    ],
  },
  {
    title: "Governance",
    hue: "orange",
    items: [
      { icon: Vote, title: "Medialane DAO", description: "The DAO governs the platform, and MDLN holders vote on Snapshot.", href: `${DOCS_URL}/dao` },
      {
        icon: Landmark,
        title: "MDLN",
        description: "The supply is fixed at 21,000,000 MDLN, and the whole treasury belongs to the DAO, with no allocation to investors or the team.",
      },
      {
        icon: HandCoins,
        title: "Creators Fund",
        description:
          "The DAO sets the platform fee and chooses which services the official apps display. Fees go to the Creators Fund, and from the second year MDLN holders vote on how it is used.",
      },
    ],
  },
];

export default function InfrastructurePage() {
  return (
    <Page>
      <RaysHero title={title} description={description} compact />
      {GROUPS.map((group) => (
        <Wide key={group.title} className="space-y-10">
          <Heading title={group.title} />
          <div className={`grid gap-5 sm:grid-cols-2 ${group.items.length === 4 ? "lg:grid-cols-4" : "lg:grid-cols-3"}`}>
            {group.items.map((item, index) => (
              <div key={item.title} className={group.items.length === 5 && index === 0 ? "sm:col-span-2" : ""}>
                <IconCard hue={group.hue} {...item} />
              </div>
            ))}
          </div>
        </Wide>
      ))}
    </Page>
  );
}
