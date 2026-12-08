import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { VideoFrame } from "@/components/site/page-shell";
import { canonical, buildSocialMetadata } from "@/lib/seo";
import { CONSUMER_APP_URL, DOCS_URL } from "@/lib/site";

const title = "How it works";
const description = "How a creative work becomes an asset, and the services a creator can use to earn from it.";

export const metadata: Metadata = {
  title,
  description,
  alternates: canonical("/platform"),
  ...buildSocialMetadata({ title, description, imageAlt: "How tokenization works for creators" }),
};

const STEPS = [
  { title: "Upload the file", description: "Any media file can be used, along with a title and a description." },
  { title: "Choose the terms", description: "The creator picks a license and an AI policy. A royalty for resales can be set here too." },
  { title: "Create the asset", description: "The asset is recorded on Starknet with its author and date." },
  { title: "Receive it", description: "The asset arrives in the creator's wallet, where it can be listed for sale." },
];

const EXAMPLE_ASSET_URL = `${CONSUMER_APP_URL}/asset/starknet/0x0024b147ebea6d7b195c133edb6967b1d5708e53149db1bc027d05bb837205cf/5`;

const EXAMPLE_TERMS = [
  { label: "License", value: "Attribution ShareAlike" },
  { label: "Commercial use", value: "Yes" },
  { label: "Derivatives", value: "Share-Alike" },
  { label: "Attribution", value: "Required" },
  { label: "Territory", value: "Worldwide" },
  { label: "AI and data mining", value: "Allowed" },
];

const WAYS_TO_EARN = [
  {
    title: "Single sale",
    href: `${DOCS_URL}/learn/marketplace`,
    description: "A work is listed at a price, and buyers can also send offers.",
    paid: "when a purchase completes or an offer is accepted",
  },
  {
    title: "Limited editions",
    href: "/services/nfteditions",
    description: "A work is released in a set number of copies, which collectors can buy and trade.",
    paid: "as each copy sells",
  },
  {
    title: "NFT drop",
    href: `${DOCS_URL}/learn/collection-drop`,
    description: "A new collection opens to an audience for a set period, free or at a chosen price.",
    paid: "each time a collector mints",
  },
  {
    title: "Tickets",
    href: "/services/tickets",
    description: "Event tickets have their own supply and validity dates. The creator decides if they can be passed on.",
    paid: "as tickets sell",
  },
  {
    title: "Memberships",
    href: "/services/club",
    description: "A club has tiers, and each membership card is an asset that can be sold on the marketplace.",
    paid: "as cards sell",
  },
  {
    title: "Sponsorship",
    href: "/services/sponsorship",
    description: "A sponsor bids on a work or proposes terms to its owner, and receives a license.",
    paid: "when the owner accepts",
  },
  {
    title: "Royalties",
    href: `${DOCS_URL}/learn/programmable-licensing`,
    description: "A percentage chosen by the creator applies when the work is resold on the marketplace.",
    paid: "in the same transaction as the resale",
  },
  {
    title: "Coins",
    href: `${DOCS_URL}/learn/creator-coin`,
    description: "A fixed-supply coin opens with its own public market. The creator can buy up to 10% of the supply at the launch price.",
    paid: "through the value of the coins they hold, which can rise or fall",
  },
];

const CAPITAL_MARKETS = [
  { title: "Funding ahead of time", description: "Tickets and season passes can be sold before the dates they cover." },
  { title: "Prices from demand", description: "Offers and counter-offers show what people are willing to pay for a work." },
  { title: "Resale", description: "Owners can list what they hold, and the creator's royalty applies to the sale." },
  { title: "Community coins", description: "A coin gives a community an asset to hold together, with a public price." },
];

const EXAMPLE_SALES = [
  {
    title: "First sale at 100 USDC",
    rows: [
      { label: "Buyer pays", value: "101 USDC" },
      { label: "Creator receives", value: "100 USDC" },
      { label: "Creators fund receives", value: "1 USDC" },
    ],
  },
  {
    title: "Resale at 200 USDC with a 10% royalty",
    rows: [
      { label: "Buyer pays", value: "202 USDC" },
      { label: "Seller receives", value: "180 USDC" },
      { label: "Creator receives", value: "20 USDC" },
      { label: "Creators fund receives", value: "2 USDC" },
    ],
  },
];

const QUESTIONS = [
  {
    question: "What can a buyer do with the work?",
    answer: "The license recorded with the asset describes it. The terms can be read on the asset's page before buying.",
  },
  { question: "Which currencies can buyers use?", answer: "STRK, ETH, USDC, USDT and WBTC. Prices are also shown in US dollars." },
  {
    question: "What does it cost to create an asset?",
    answer:
      "Creating and listing on medialane.io is free, with network costs sponsored for supported actions. The Launchpad on this portal uses credits, and each action is listed on the pricing page.",
  },
  {
    question: "Can a whole catalog be tokenized?",
    answer: "Yes. Data Tokenization creates many assets in one run, with license terms recorded for each item.",
  },
  {
    question: "Can the terms be changed later?",
    answer: "The record is permanent, so it helps to review the terms before creating the asset.",
  },
];

const GUIDES = [
  { label: "Tokenization", href: `${DOCS_URL}/learn/tokenization` },
  { label: "Programmable licensing", href: `${DOCS_URL}/learn/programmable-licensing` },
  { label: "Marketplace", href: `${DOCS_URL}/learn/marketplace` },
  { label: "Sponsorship", href: `${DOCS_URL}/learn/ip-sponsorship` },
];

const SOFT = "text-foreground/70";
const RULE = "border-t border-foreground/10";
const SPLIT = "grid gap-8 lg:grid-cols-[1fr_1.25fr] lg:gap-20";

function Heading({ title, children }: { title: string; children?: ReactNode }) {
  return (
    <div className="max-w-xl space-y-3.5">
      <h2 className="font-display text-[1.7rem] font-semibold leading-[1.12] text-foreground sm:text-[2rem] lg:text-[2.5rem]">{title}</h2>
      {children ? <p className={`text-pretty text-[1.0625rem] leading-relaxed ${SOFT}`}>{children}</p> : null}
    </div>
  );
}

function Point({ title, description }: { title: string; description: string }) {
  return (
    <div className="space-y-1.5">
      <h3 className="font-display text-lg font-semibold text-foreground">{title}</h3>
      <p className={`text-pretty text-[0.9375rem] leading-relaxed ${SOFT}`}>{description}</p>
    </div>
  );
}

function Facts({ rows }: { rows: { label: string; value: string }[] }) {
  return (
    <dl className="text-[0.9375rem]">
      {rows.map((row) => (
        <div key={row.label} className={`flex justify-between gap-4 py-3 ${RULE}`}>
          <dt className={SOFT}>{row.label}</dt>
          <dd className="text-right font-medium tabular-nums text-foreground">{row.value}</dd>
        </div>
      ))}
    </dl>
  );
}

function TextLink({ href, className = "", children }: { href: string; className?: string; children: ReactNode }) {
  const classes = `transition-colors hover:text-primary ${className}`;
  return href.startsWith("/") ? (
    <Link href={href} className={classes}>
      {children}
    </Link>
  ) : (
    <a href={href} target="_blank" rel="noopener noreferrer" className={classes}>
      {children}
    </a>
  );
}

export default function PlatformPage() {
  return (
    <div className="mx-auto w-full max-w-screen-xl space-y-24 px-4 pb-24 pt-28 sm:px-6 lg:space-y-32 lg:pb-32 lg:pt-40">
      <header className="max-w-3xl">
        <h1 className="font-display text-[2.6rem] font-semibold leading-[1.02] text-foreground sm:text-6xl sm:leading-[1.02] lg:text-7xl lg:leading-[1.02]">{title}</h1>
        <p className={`mt-6 text-pretty text-lg leading-normal sm:text-xl ${SOFT}`}>
          Tokenization turns a creative work into an asset its creator owns. The creator can sell or license that asset, and the people who follow the work can
          help fund it.
        </p>
        <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4 text-[0.9375rem] font-medium">
          <a
            href={`${CONSUMER_APP_URL}/launchpad`}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full bg-foreground px-6 py-3 text-background transition-opacity hover:opacity-85"
          >
            Create on medialane.io
          </a>
          <a href="#earn" className="transition-colors hover:text-primary">
            See the ways to earn
          </a>
        </div>
      </header>

      <section className="space-y-10 lg:space-y-12">
        <Heading title="Tokenizing a work">The steps are the same for a song, a photograph, a film or an article.</Heading>
        <ol className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-10">
          {STEPS.map((step, index) => (
            <li key={step.title} className="flex gap-4 lg:block lg:space-y-4">
              <span aria-hidden className="w-5 shrink-0 font-display text-2xl font-semibold leading-none text-primary lg:block">
                {index + 1}
              </span>
              <Point {...step} />
            </li>
          ))}
        </ol>
      </section>

      <section className="grid items-center gap-10 lg:grid-cols-[1.1fr_1fr] lg:gap-20">
        <Image
          src="/img/asset-ny-5.jpg"
          alt="NY #5, a photograph of the Manhattan skyline"
          width={1400}
          height={1400}
          sizes="(min-width: 1280px) 620px, (min-width: 1024px) 50vw, 100vw"
          className="aspect-square w-full rounded-3xl object-cover"
        />
        <div className="space-y-7">
          <Heading title="What an asset records">
            NY #5 is a photograph and an asset on Medialane. Its terms are part of the record, and anyone can read them.
          </Heading>
          <Facts rows={EXAMPLE_TERMS} />
          <TextLink href={EXAMPLE_ASSET_URL} className="inline-block text-[0.9375rem] font-medium underline decoration-foreground/25 underline-offset-4">
            View this asset
          </TextLink>
        </div>
      </section>

      <section id="earn" className="scroll-mt-24 space-y-9">
        <Heading title="Ways to earn">Each service brings in income differently, and one work can use several.</Heading>
        <ul>
          {WAYS_TO_EARN.map((way) => (
            <li key={way.title} className={`grid gap-1.5 py-5 text-[0.9375rem] leading-relaxed lg:grid-cols-[13rem_1fr_20rem] lg:items-baseline lg:gap-12 ${RULE}`}>
              <h3 className="font-display text-lg font-semibold text-foreground">
                <TextLink href={way.href}>{way.title}</TextLink>
              </h3>
              <p className={`text-pretty ${SOFT}`}>{way.description}</p>
              <p className={`text-pretty ${SOFT}`}>
                <span className="font-medium text-foreground">Paid</span> {way.paid}
              </p>
            </li>
          ))}
        </ul>
      </section>

      <section className={SPLIT}>
        <Heading title="Creator capital markets">
          Capital markets are where projects find funding. In creator capital markets the asset is a creative work, and its audience can take part.
        </Heading>
        <div className="grid gap-8 sm:grid-cols-2 lg:gap-x-12 lg:gap-y-10 lg:pt-2">
          {CAPITAL_MARKETS.map((point) => (
            <Point key={point.title} {...point} />
          ))}
        </div>
      </section>

      <section className="space-y-9">
        <Heading title="Where the money goes">
          Two example sales of the same work. The 1% fee goes to the creators fund, and Medialane DAO members vote on how the fund is used.
        </Heading>
        <div className="grid gap-11 lg:grid-cols-2 lg:gap-20">
          {EXAMPLE_SALES.map((sale) => (
            <div key={sale.title} className="space-y-4">
              <h3 className="font-display text-lg font-semibold text-foreground">{sale.title}</h3>
              <Facts rows={sale.rows} />
            </div>
          ))}
        </div>
      </section>

      <section className={SPLIT}>
        <Heading title="Questions" />
        <div>
          {QUESTIONS.map((item) => (
            <details key={item.question} className={`group ${RULE}`}>
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-4 text-[1.0625rem] font-medium text-foreground [&::-webkit-details-marker]:hidden">
                {item.question}
                <span aria-hidden className={`text-2xl font-normal leading-none transition-transform group-open:rotate-45 ${SOFT}`}>
                  +
                </span>
              </summary>
              <p className={`max-w-2xl text-pretty pb-5 pr-8 leading-relaxed ${SOFT}`}>{item.answer}</p>
            </details>
          ))}
        </div>
      </section>

      <VideoFrame id="uH3jem2_Ix8" title="Trailer: the story of media" />

      <section className={SPLIT}>
        <Heading title="Read more">These guides in the documentation go into more detail.</Heading>
        <ul className="font-medium text-foreground">
          {GUIDES.map((guide) => (
            <li key={guide.label} className={RULE}>
              <TextLink href={guide.href} className="block py-3.5">
                {guide.label}
              </TextLink>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
