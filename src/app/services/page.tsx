import type { Metadata } from "next";
import { canonical, buildSocialMetadata } from "@/lib/seo";
import { ContentPage, PageIntro, ReadMore, Rows, Stacked } from "@/components/site/content";
import { CONSUMER_APP_URL, DOCS_URL } from "@/lib/site";

const title = "Services";
const description =
  "Services for registering creative work, issuing tickets and certificates, and earning from what you own.";

export const metadata: Metadata = {
  title,
  description,
  alternates: canonical("/services"),
  ...buildSocialMetadata({ title, description, imageAlt: "Medialane Services" }),
};

const LAUNCHPAD = [
  { href: "/services/data-tokenization", title: "Data Tokenization", description: "Register a catalog in one run, with the author, date and license terms recorded for each item." },
  { href: "/services/tickets", title: "IP Ticketing", description: "Create tickets with their own supply and validity dates, and send them to a list of recipients." },
  { href: "/services/certificates", title: "Certificate Emission", description: "Issue non-transferable certificates to a list of people, who hold them in their own wallet." },
];

const MARKETPLACE = [
  { href: "/services/nfteditions", title: "Limited editions and drops", description: "Release a work in a set number of copies, or open a new collection for a set period." },
  { href: "/services/club", title: "Clubs", description: "Run a membership program with cards that members own and can resell." },
  { href: "/services/sponsorship", title: "Sponsorship", description: "A sponsor pays the owner of a work and receives a license." },
];

const NEEDS = [
  { href: "/services/ip", title: "Show who made a work", description: "Publishers, studios and freelancers can record authorship and date before sharing their work." },
  { href: "/services/ai-data", title: "Set terms for AI", description: "Data owners and media archives can record an AI policy and a license with each work." },
  { href: "/services/tokenize", title: "Issue credentials", description: "Schools, event organizers and associations can send credentials to the people they serve." },
  { href: "/infrastructure", title: "Add it to a product", description: "Product teams can offer these services inside their own app through the API." },
];

export default function ServicesPage() {
  return (
    <ContentPage>
      <PageIntro title={title} description={description} image="/img/video-creator.webp" primary={{ label: "Open the Launchpad", href: "/launchpad" }} secondary={{ label: "Pricing", href: "/pricing" }} />
      <Stacked title="On this portal" description="These run from the Launchpad and are paid with credits.">
        <Rows items={LAUNCHPAD} />
      </Stacked>
      <Stacked title="On medialane.io" description="Creators use these to sell to an audience. They are also available through the API.">
        <Rows items={MARKETPLACE} />
      </Stacked>
      <Stacked title="Find a service by need">
        <Rows items={NEEDS} />
      </Stacked>
      <ReadMore
        links={[
          { label: "How it works", href: "/platform" },
          { label: "Service guides", href: `${DOCS_URL}/learn/services` },
          { label: "Open medialane.io", href: CONSUMER_APP_URL },
          { label: "Talk to us", href: "/contact" },
        ]}
      />
    </ContentPage>
  );
}
