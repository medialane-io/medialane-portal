import type { Metadata } from "next";
import { canonical, buildSocialMetadata } from "@/lib/seo";
import { ContentPage, PageIntro, PhotoLinks, ReadMore, Stacked } from "@/components/site/content";
import { SERVICES, photoLinks } from "@/lib/services-content";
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

const NEEDS = [
  { slug: "ip", title: "Show who made a work", description: "Publishers, studios and freelancers can record authorship and date before sharing their work." },
  { slug: "ai-data", title: "Set terms for AI", description: "Data owners and media archives can record an AI policy and a license with each work." },
  { slug: "tokenize", title: "Issue credentials", description: "Schools, event organizers and associations can send credentials to the people they serve." },
] as const;

export default function ServicesPage() {
  return (
    <ContentPage>
      <PageIntro title={title} description={description} image="/img/video-creator.webp" primary={{ label: "Open the Launchpad", href: "/launchpad" }} secondary={{ label: "Pricing", href: "/pricing" }} />
      <Stacked title="On this portal" description="These run from the Launchpad and are paid with credits.">
        <PhotoLinks items={photoLinks(["data-tokenization", "tickets", "certificates"])} columns={3} />
      </Stacked>
      <Stacked title="On medialane.io" description="Creators use these to sell to an audience. They are also available through the API.">
        <PhotoLinks items={photoLinks(["nfteditions", "club", "sponsorship"])} columns={3} />
      </Stacked>
      <Stacked title="Find a service by need">
        <PhotoLinks items={NEEDS.map(({ slug, title, description }) => ({ title, description, image: SERVICES[slug].image, href: SERVICES[slug].href }))} columns={3} />
      </Stacked>
      <ReadMore
        links={[
          { label: "How it works", href: "/platform" },
          { label: "Add these services to your product", href: "/infrastructure" },
          { label: "Service guides", href: `${DOCS_URL}/learn/services` },
          { label: "Open medialane.io", href: CONSUMER_APP_URL },
          { label: "Talk to us", href: "/contact" },
        ]}
      />
    </ContentPage>
  );
}
