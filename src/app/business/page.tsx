import type { Metadata } from "next";
import { ContentPage, Facts, Feature, PageIntro, Questions, Stacked, Steps, type TextItem } from "@/components/site/content";
import { exampleRows, type ExampleRun } from "@/lib/launchpad/example";
import { livePricing } from "@/lib/live-data";
import { questions } from "@/lib/questions";
import { buildSocialMetadata, canonical } from "@/lib/seo";
import { SERVICES, type ServiceSlug } from "@/lib/services-content";

const title = "Business";
const description = "Issue credentials and tickets, or register the work your organization creates. Each example below shows what a run includes and what it costs.";

export const metadata: Metadata = {
  title,
  description,
  alternates: canonical("/business"),
  ...buildSocialMetadata({ title, description, imageAlt: "Medialane for business" }),
};

const SECTORS: (TextItem & ExampleRun & { image: string; service: ServiceSlug })[] = [
  {
    title: "Education",
    description: "Schools and training programs can issue a certificate to each person who completes a course. Employers can check it onchain.",
    image: "/img/certificates.webp",
    service: "certificates",
    rows: [{ label: "Example", value: "A course with 80 graduates" }],
    run: { service: "certificates", count: 80, newCollection: true, newWallets: 80 },
  },
  {
    title: "Events",
    description: "Organizers can send tickets with validity dates to a list of people. Holders can resell a ticket, and a royalty can go to the organizer.",
    image: "/img/tickets.webp",
    service: "tickets",
    rows: [{ label: "Example", value: "A concert with 300 tickets" }],
    run: { service: "tickets", count: 300, newCollection: true, newWallets: 300 },
  },
  {
    title: "Media and publishing",
    description: "Publishers can register an archive with its license and AI policy, which people and software can read for each work.",
    image: "/img/video-creator.webp",
    service: "ai-data",
    rows: [{ label: "Example", value: "An archive of 200 works" }],
    run: { service: "data-tokenization", count: 200, newCollection: true, newWallets: 0 },
  },
  {
    title: "Agencies and studios",
    description: "Teams can record who made a concept and when, before presenting it to a client.",
    image: "/img/creator.webp",
    service: "ip",
    rows: [{ label: "Example", value: "A campaign with 20 pieces" }],
    run: { service: "data-tokenization", count: 20, newCollection: true, newWallets: 0 },
  },
  {
    title: "Associations and clubs",
    description: "Associations can recognize their members with certificates each year. Membership cards with tiers can be created on medialane.io.",
    image: "/img/sponsorship.webp",
    service: "tokenize",
    rows: [{ label: "Example", value: "Certificates for 150 members" }],
    run: { service: "certificates", count: 150, newCollection: true, newWallets: 150 },
  },
  {
    title: "Research",
    description: "Research groups can register papers and open datasets with their authors and license. Registered files are public, so confidential data should stay out.",
    image: "/img/organizations.webp",
    service: "data-tokenization",
    rows: [{ label: "Example", value: "50 papers and datasets" }],
    run: { service: "data-tokenization", count: 50, newCollection: true, newWallets: 0 },
  },
];

const START = [
  { title: "Create an account", description: "Sign in with an email address and set up a passkey." },
  { title: "Add credits", description: "Credits are bought with USDC and stay in your balance." },
  { title: "Prepare the run", description: "Add the files or the recipient list in the Launchpad. The total is shown before you pay." },
  { title: "Approve it", description: "You approve the run with your passkey, and the assets go to your wallet or to your recipients." },
];

export default async function BusinessPage() {
  const rules = (await livePricing())?.pricing.rules ?? [];

  return (
    <ContentPage>
      <PageIntro title={title} description={description} image="/img/business.webp" primary={{ label: "Open the Launchpad", href: "/launchpad" }} secondary={{ label: "Describe your project", href: "/contact" }} />
      {SECTORS.map((sector, index) => (
        <Feature
          key={sector.title}
          title={sector.title}
          description={sector.description}
          image={sector.image}
          imageSide={index % 2 === 0 ? "left" : "right"}
          action={{ label: SERVICES[sector.service].title, href: SERVICES[sector.service].href }}
        >
          <Facts rows={exampleRows(sector, rules)} />
        </Feature>
      ))}
      <Stacked title="How to start" description="The estimates above include a new collection, and a wallet for every recipient.">
        <Steps steps={START} />
      </Stacked>
      <Questions items={questions("recipientWallets", "receiving", "publicFiles", "cost")} />
    </ContentPage>
  );
}
