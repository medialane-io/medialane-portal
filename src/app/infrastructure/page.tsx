import type { Metadata } from "next";
import { ContentPage, PageIntro, Rows, Stacked } from "@/components/site/content";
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

const CONTRACTS = [
  {
    title: "Verified transactions",
    description:
      "Each transaction on Starknet is proven with a STARK proof and verified on Ethereum. These proofs work without a trusted setup and rely on hash functions considered resistant to quantum computers.",
  },
  { title: "Open access", description: "Anyone can create, list, buy or build on Medialane without asking permission." },
  {
    title: "Fixed contracts",
    description: "The marketplace and factory contracts are fixed at deployment, with no administrator, so their rules stay as written.",
  },
  { title: "Fee-free contracts", description: "Medialane's contracts charge no fees, and registration runs on Mediolano, which is also free." },
  { title: "Direct transfers", description: "Assets and payments move directly between users." },
];

const RECORDS = [
  { title: "The chain as the record", description: "Medialane's database is built from the public chain and can be rebuilt from it at any time." },
  {
    title: "Public records, minimal data",
    description: "Authorship, ownership and trade history are public because they prove ownership, and Medialane keeps as little personal data as it can.",
  },
  { title: "AI agents", description: "Agents use the same API, prices and contracts as people." },
  {
    title: "Open source",
    description: "All contracts and apps are open source under the MIT license. The wallet contract is a GPL-3.0 fork of an account contract audited by ChainSecurity.",
    href: "https://github.com/medialane-io",
  },
];

const GOVERNANCE = [
  { title: "Medialane DAO", description: "The DAO governs the platform, and MDLN holders vote on Snapshot.", href: `${DOCS_URL}/dao` },
  {
    title: "MDLN",
    description: "The supply is fixed at 21,000,000 MDLN, and the whole treasury belongs to the DAO, with no allocation to investors or the team.",
  },
  {
    title: "Creators Fund",
    description: "The DAO sets the platform fee and chooses which services the official apps display. Fees go to the Creators Fund, and from the second year MDLN holders vote on how it is used.",
  },
];

export default function InfrastructurePage() {
  return (
    <ContentPage>
      <PageIntro title={title} description={description} />
      <Stacked title="Contracts and transactions">
        <Rows items={CONTRACTS} />
      </Stacked>
      <Stacked title="Records and code">
        <Rows items={RECORDS} />
      </Stacked>
      <Stacked title="Governance">
        <Rows items={GOVERNANCE} />
      </Stacked>
    </ContentPage>
  );
}
