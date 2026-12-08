import Image from "next/image";
import Link from "next/link";
import { CardGrid, InfoCard, PageBody, PageHero, Section } from "@/components/site/page-shell";
import { BERNE_COUNTRIES, CONSUMER_APP_URL } from "@/lib/site";

const RECORD_POINTS = [
  { title: "Author and date", description: "Who registered the work and when." },
  { title: "License terms", description: "What others may do with the work, including commercial use and derivatives." },
  { title: "AI policy", description: "Whether AI systems may use the work." },
  { title: "Royalty", description: "The percentage its creator receives from resales." },
];

const SERVICES = [
  {
    href: "/services/data-tokenization",
    title: "Data Tokenization",
    description: "Register a catalog in one run, with license terms recorded for each item.",
    image: "/img/registration.webp",
  },
  {
    href: "/services/tickets",
    title: "IP Ticketing",
    description: "Tickets with their own supply and validity dates, sent to a list of recipients.",
    image: "/img/tickets.webp",
  },
  {
    href: "/services/certificates",
    title: "Certificate Emission",
    description: "Non-transferable certificates, sent to the wallets of a list of recipients.",
    image: "/img/certificates.webp",
  },
];

const BUILD = [
  { href: "/developers", title: "Developers", description: "An API and SDK for creating assets and reading onchain data." },
  { href: "/agents", title: "AI agents", description: "Agents sign in with a keypair and pay for calls in USDC." },
  { href: "/infrastructure", title: "Infrastructure", description: "Tokenization and licensing inside your own product." },
  { href: "/pricing", title: "Pricing", description: "The price of each action, in credits." },
];

export function HomePage() {
  return (
    <div className="pb-24">
      <PageHero
        eyebrow="Portal"
        title="Tokenize and monetize intellectual property"
        description="Register creative work with its author and license terms, then sell it or license it. The Launchpad also issues tickets and certificates, and the API brings these services into other products."
      >
        <div className="flex flex-wrap items-center justify-center gap-3">
          <Link
            href="/launchpad"
            className="inline-flex items-center rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-90"
          >
            Open the Launchpad
          </Link>
          <Link
            href="/account"
            className="inline-flex items-center rounded-full border border-primary px-6 py-3 text-sm font-semibold text-primary transition-colors hover:bg-primary hover:text-primary-foreground"
          >
            Get an API key
          </Link>
        </div>
      </PageHero>

      <PageBody>
        <Section
          id="launchpad"
          title="Launchpad services"
          description="Available on this portal and paid with credits."
        >
          <CardGrid columns={3}>
            {SERVICES.map((service) => (
              <InfoCard key={service.title} {...service} />
            ))}
          </CardGrid>
        </Section>

        <Section
          id="ai"
          title="What an asset records"
          description={`The record is stored with the work, and anyone can check it. It is built for the Berne Convention, which covers ${BERNE_COUNTRIES} countries.`}
        >
          <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
            {RECORD_POINTS.map((point) => (
              <div key={point.title} className="space-y-2 border-l-2 border-primary/60 pl-5">
                <h3 className="font-display text-lg font-semibold text-foreground">{point.title}</h3>
                <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">{point.description}</p>
              </div>
            ))}
          </div>
          <div className="text-center">
            <Link href="/platform" className="text-sm font-medium text-primary hover:underline">
              How it works
            </Link>
          </div>
        </Section>

        <section className="grid items-center gap-12 lg:grid-cols-2">
          <div className="relative aspect-[3/2] overflow-hidden rounded-3xl">
            <Image src="/img/developers.webp" alt="" fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
          </div>
          <div className="space-y-8">
            <div className="space-y-3">
              <h2 className="font-display text-3xl font-bold leading-tight text-foreground sm:text-4xl">Build on the API</h2>
              <p className="text-base text-muted-foreground sm:text-lg">These services are also available through the API.</p>
            </div>
            <ul className="divide-y divide-border/60">
              {BUILD.map((item) => (
                <li key={item.title}>
                  <Link href={item.href} className="group flex items-start justify-between gap-6 py-5">
                    <div className="space-y-1">
                      <h3 className="font-display text-lg font-semibold text-foreground">{item.title}</h3>
                      <p className="text-sm text-muted-foreground sm:text-base">{item.description}</p>
                    </div>
                    <span aria-hidden className="pt-1 text-primary transition-transform group-hover:translate-x-1">
                      →
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <div className="space-y-6">
          <p className="text-center text-sm text-muted-foreground">
            Creating or collecting?{" "}
            <a href={CONSUMER_APP_URL} target="_blank" rel="noopener noreferrer" className="font-medium text-primary hover:underline">
              Open medialane.io
            </a>
          </p>
        </div>
      </PageBody>
    </div>
  );
}
