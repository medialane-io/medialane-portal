import type { Metadata } from "next";
import { ArrowLeftRight, Bot, Clock, Coins, Globe, Handshake, Image as ImageIcon, Layers, ShieldCheck, Ticket, Users } from "lucide-react";
import { Heading } from "@/components/site/content";
import { AsideHeader, Band, NextStep, Page, PhotoSplit, Wide } from "@/components/site/visuals";
import { AlwaysOpenDial } from "./visuals";
import { buildSocialMetadata, canonical } from "@/lib/seo";

const title = "Global markets";
const description =
  "An online marketplace where users list, sell and buy registered creative work.";

export const metadata: Metadata = {
  title,
  description,
  alternates: canonical("/global-markets"),
  ...buildSocialMetadata({ title, description, imageAlt: title }),
};

const ALWAYS_ON = [
  { icon: Clock, title: "Open around the clock", text: "Listings are available at any time." },
  { icon: Globe, title: "Accessible worldwide", text: "The marketplace is available online." },
  { icon: Handshake, title: "Direct between parties", text: "Payment goes to the owner's wallet." },
  { icon: ArrowLeftRight, title: "Atomic settlement", text: "Payment and ownership transfer in a single transaction." },
];

const TRADED: { icon: typeof Bot; hue: string; title: string; description: string; kind: string }[] = [
  { icon: ImageIcon, hue: "blue", title: "Works and collections", description: "Photographs, music and other works, listed individually or as a collection." , kind: "One of a kind" },
  { icon: Layers, hue: "purple", title: "Limited editions", description: "A set number of identical copies of a work, each with its own owner." , kind: "Edition" },
  { icon: ShieldCheck, hue: "rose", title: "Licenses", description: "Licenses received through sponsorship, which the sponsor can transfer." , kind: "One of a kind" },
  { icon: Users, hue: "maeve", title: "Memberships", description: "Cards that give access to a creator's community." , kind: "Edition" },
  { icon: Ticket, hue: "orange", title: "Tickets", description: "Event tickets, which holders can offer for resale when the organizer allows it." , kind: "Edition" },
  { icon: Bot, hue: "purple", title: "Works for AI training", description: "Catalogs with a recorded AI policy." , kind: "One of a kind" },
  { icon: Coins, hue: "blue", title: "Creator coins", description: "Coins with a fixed supply and permanently locked liquidity." , kind: "Coin" },
];

const PROPERTIES = [
  {
    title: "Censorship resistant",
    text: "The market runs on smart contracts, on a public and decentralized network.",
  },
  {
    title: "Permissionless",
    text: "Anyone with a wallet can create, list, buy and sell.",
  },
  {
    title: "Immutable rules",
    text: "Marketplace rules are fixed at deployment and apply equally to everyone.",
  },
  {
    title: "Public history",
    text: "The owner and history of an asset are public.",
  },
];

export default function GlobalMarketsPage() {
  return (
    <Page>
      <AsideHeader title={title} description={description} aside={<AlwaysOpenDial />} actions={[{ label: "Contact the team", href: "/contact" }, { label: "See the services", href: "/services" }]} />

      <Wide>
        <ul className="grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-4">
          {ALWAYS_ON.map(({ icon: Icon, title: name, text }) => (
            <li key={name} className="flex gap-4">
              <Icon aria-hidden className="mt-1 h-6 w-6 shrink-0 text-[hsl(var(--brand-blue))]" strokeWidth={1.8} />
              <div>
                <p className="font-display text-lg font-semibold leading-snug text-foreground">{name}</p>
                <p className="mt-1 text-[0.9375rem] leading-relaxed text-foreground/65">{text}</p>
              </div>
            </li>
          ))}
        </ul>
      </Wide>

      <Wide className="space-y-10">
        <PhotoSplit image="/img/content-creator-video.webp">
          <Heading title="Assets on the market">Types of asset that can be listed. Certificates and proof of attendance stay with the person who received them.</Heading>
        </PhotoSplit>
        <ul className="space-y-3 md:hidden">
          {TRADED.map(({ icon: Icon, hue, title: name, description: text, kind }) => (
            <li key={name} className="rounded-[1.5rem] bg-foreground/[0.035] p-5">
              <p className="flex items-center gap-3">
                <span aria-hidden style={{ background: `hsl(var(--brand-${hue}))` }} className="grid h-9 w-9 shrink-0 place-items-center rounded-xl text-white">
                  <Icon className="h-[1.1rem] w-[1.1rem]" strokeWidth={2} />
                </span>
                <span className="font-display text-lg font-semibold text-foreground">{name}</span>
                <span className="ml-auto text-sm font-medium text-foreground/60">{kind}</span>
              </p>
              <p className="mt-3 text-[0.9375rem] leading-relaxed text-foreground/70">{text}</p>
            </li>
          ))}
        </ul>
        <div className="hidden md:block">
          <table className="w-full border-separate border-spacing-y-1.5 text-left">
            <thead>
              <tr className="text-sm text-foreground/55">
                <th scope="col" className="px-5 pb-2 font-medium">Asset</th>
                <th scope="col" className="px-5 pb-2 font-medium">Description</th>
                <th scope="col" className="px-5 pb-2 font-medium">Type</th>
              </tr>
            </thead>
            <tbody>
              {TRADED.map(({ icon: Icon, hue, title: name, description: text, kind }) => (
                <tr key={name} className="[&>*]:bg-foreground/[0.035]">
                  <th scope="row" className="whitespace-nowrap rounded-l-2xl px-5 py-4 align-middle">
                    <span className="flex items-center gap-3">
                      <span aria-hidden style={{ background: `hsl(var(--brand-${hue}))` }} className="grid h-9 w-9 place-items-center rounded-xl text-white">
                        <Icon className="h-[1.1rem] w-[1.1rem]" strokeWidth={2} />
                      </span>
                      <span className="font-display text-lg font-semibold text-foreground">{name}</span>
                    </span>
                  </th>
                  <td className="px-5 py-4 align-middle text-[0.9375rem] leading-relaxed text-foreground/70">{text}</td>
                  <td className="whitespace-nowrap rounded-r-2xl px-5 py-4 align-middle text-[0.9375rem] font-medium text-foreground">{kind}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Wide>

      <Band
        title="Open standards"
        hue="purple"
        description={
          <>
            <p>
              An asset can be listed on Medialane, shown on other marketplaces and held in any compatible wallet, with its record and license attached.
            </p>
            <p>Prices are shown in US dollars.</p>
          </>
        }
      />

      <Wide className="space-y-12">
        <Heading title="An open marketplace">
          Works are listed by their owners.
        </Heading>
        <dl className="space-y-10">
          {PROPERTIES.map((property) => (
            <div key={property.title} className="grid gap-3 md:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] md:gap-16">
              <dt className="font-display text-[1.75rem] font-semibold leading-tight text-foreground sm:text-[2rem]">{property.title}</dt>
              <dd className="max-w-2xl text-pretty text-[1.0625rem] leading-relaxed text-foreground/70 md:pt-2">{property.text}</dd>
            </div>
          ))}
        </dl>
      </Wide>

      <NextStep
        title="Catalog listings"
        description="The team can help with the registration and listing of a catalog."
        actions={[
          { label: "Register a catalog", href: "/launchpad/data-tokenization" },
          { label: "Contact the team", href: "/contact" },
        ]}
      />
    </Page>
  );
}
