import type { Metadata } from "next";
import { Fragment } from "react";
import { Heading, TextLink } from "@/components/site/content";
import { AsideHeader, NextStep, Page, Photo, Questions, Wide } from "@/components/site/visuals";
import { buildSocialMetadata, canonical } from "@/lib/seo";
import { CatalogGrid, PolicySpectrum } from "./visuals";

const title = "Data for AI training";
const description =
  "Creative work with a recorded AI policy, for rights holders and AI teams.";

export const metadata: Metadata = {
  title,
  description,
  alternates: canonical("/ai-data"),
  ...buildSocialMetadata({ title, description, imageAlt: title }),
};

const SIDES: { title: string; image: string; tone: string; points: string[]; who: string[] }[] = [
  {
    title: "For rights holders",
    image: "/img/healthcare-data-registration-protection.webp",
    tone: "text-[hsl(var(--brand-blue))]",
    who: ["Publishers", "Media archives", "Photo and stock libraries", "Music catalogs", "Research institutions"],
    points: [
      "An AI policy for a single work or a whole collection.",
      "A public, dated record of the uses allowed.",
      "Licenses agreed with AI teams, with fees paid to the owner.",
    ],
  },
  {
    title: "For AI teams",
    image: "/img/ai-datacenter.webp",
    tone: "text-[hsl(var(--brand-purple))]",
    who: ["AI labs", "Model builders", "Research teams", "AI agent builders"],
    points: [
      "License and AI policy of each item, available before training.",
      "A basis for selecting items with suitable terms.",
      "Documented origin for each item.",
    ],
  },
];
const ACCESS: { name: string; href: string; text: string }[] = [
  { name: "Data Tokenization", href: "/launchpad/data-tokenization", text: "Registration of a whole catalog with one license and AI policy." },
  { name: "API and SDK", href: "/developers", text: "Access to the license and AI policy of each item from existing software." },
  { name: "AI agents", href: "/agents", text: "Agents can read license terms and pay for calls with their own credits." },
];

const QUESTIONS = [
  {
    question: "What is the effect of an AI policy?",
    answer: (
      <p>
        The policy is a public, dated statement of the uses the owner allows. AI teams can check it before training, and the owner can present it as evidence of the terms. 
      </p>
    ),
  },
  {
    question: "How is a policy set for a whole catalog?",
    answer: (
      <p>
        <TextLink href="/launchpad/data-tokenization">Data Tokenization</TextLink> applies one license and one AI policy to a catalog. A policy can also be set for a single work.
      </p>
    ),
  },
  {
    question: "How is a policy updated?",
    answer: <p>The owner can offer different terms by registering a new version of the work. The original stays on record.</p>,
  },
  {
    question: "How do AI teams access the information?",
    answer: (
      <p>
        Through the public API, paid per call with credits. The process for AI agents is described on{" "}
        <TextLink href="/agents">AI agents</TextLink>.
      </p>
    ),
  },
];

export default function AiDataPage() {
  return (
    <Page>
      <AsideHeader title={title} description={description} aside={<CatalogGrid />} actions={[{ label: "Register a catalog", href: "/launchpad/data-tokenization" }, { label: "Contact the team", href: "/contact" }]} />

      <Wide>
        <div className="max-w-3xl space-y-5 text-pretty text-[1.1875rem] leading-relaxed text-foreground/75 [&_strong]:font-semibold [&_strong]:text-foreground">
          <p>
            Creative work can be licensed for AI training, with its origin and permissions on record.
          </p>
          <p>
            An AI policy records the permission of the rights holder with the work, where AI teams can read it before training.
          </p>
        </div>
      </Wide>

      <Wide className="space-y-10">
        <Heading title="AI policies">A registered work carries one of these policies with its license.</Heading>
        <PolicySpectrum />
      </Wide>

      <Wide className="space-y-10">
        <Heading title="Rights holders and AI teams">Uses of the same record by each group.</Heading>
        <div className="grid gap-12 md:grid-cols-[minmax(0,1fr)_0.375rem_minmax(0,1fr)] md:gap-12">
          {SIDES.map((side, index) => (
            <Fragment key={side.title}>
              {index === 1 ? <span aria-hidden className="hidden rounded-full bg-gradient-to-b from-[hsl(var(--brand-blue))] to-[hsl(var(--brand-purple))] md:block" /> : null}
              <section className={index === 0 ? "md:text-right" : ""}>
                <Photo image={side.image} className="mb-8 aspect-[3/2]" />
                <h3 className={`font-display text-[1.75rem] font-semibold ${side.tone}`}>{side.title}</h3>
                <ul className="mt-5 space-y-3">
                  {side.points.map((point) => (
                    <li key={point} className="text-pretty text-[1.0625rem] leading-relaxed text-foreground/75">
                      {point}
                    </li>
                  ))}
                </ul>
                <p className={`mt-6 flex flex-wrap gap-2 ${index === 0 ? "md:justify-end" : ""}`}>
                  {side.who.map((name) => (
                    <span key={name} className="rounded-full bg-foreground/[0.05] px-3 py-1 text-sm font-medium text-foreground/75">
                      {name}
                    </span>
                  ))}
                </p>
              </section>
            </Fragment>
          ))}
        </div>
      </Wide>

      <Wide className="space-y-10">
        <Heading title="Access" />
        <ul className="space-y-3">
          {ACCESS.map((item) => (
            <li key={item.name} className="grid gap-2 rounded-[1.5rem] bg-foreground/[0.035] px-7 py-6 md:grid-cols-[16rem_minmax(0,1fr)] md:items-center md:gap-10">
              <TextLink href={item.href} className="font-display text-xl font-semibold text-foreground">
                {item.name}
              </TextLink>
              <p className="text-pretty text-[0.9375rem] leading-relaxed text-foreground/70">{item.text}</p>
            </li>
          ))}
        </ul>
      </Wide>

      <Questions items={QUESTIONS} />

      <NextStep
        title="Catalogs for AI training"
        description="The team can help with the registration and licensing of a catalog."
        actions={[
          { label: "Register a catalog", href: "/launchpad/data-tokenization" },
          { label: "Contact the team", href: "/contact" },
        ]}
      />
    </Page>
  );
}
