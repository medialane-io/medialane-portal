import type { Metadata } from "next";
import { ContentPage, Feature, PageIntro, Points, Split, Stacked } from "@/components/site/content";
import { ProjectBrief } from "@/components/site/project-brief";
import { buildSocialMetadata, canonical } from "@/lib/seo";

const title = "Partners";
const description = "Bring tokenization and licensing to your customers, through your own product or as a service you offer.";

export const metadata: Metadata = {
  title,
  description,
  alternates: canonical("/partners"),
  ...buildSocialMetadata({ title, description, imageAlt: "Medialane partners" }),
};

const SUITS = [
  { title: "Software companies", description: "Creative tools, course platforms and event apps can add assets to what they already offer." },
  { title: "Agencies and consultants", description: "Teams that run campaigns, events or programs can issue assets for their clients." },
  { title: "Archives and publishers", description: "Catalog owners can make their license terms readable by people and software." },
  { title: "AI teams", description: "Teams that need licensed material can read the terms of each work before using it." },
];

export default function PartnersPage() {
  return (
    <ContentPage>
      <PageIntro title={title} description={description} image="/img/sponsorship.webp" primary={{ label: "Describe your project", href: "#brief" }} secondary={{ label: "Pricing", href: "/pricing" }} />
      <Feature
        title="Add Medialane to your product"
        description="The API creates assets, sends them and reads who owns them. Your team designs the screens, and your customers approve actions from their own wallet."
        image="/img/developers.webp"
        imageSide="left"
        action={{ label: "Infrastructure", href: "/infrastructure" }}
      />
      <Feature
        title="Run the Launchpad for clients"
        description="Issue tickets and certificates, or register a catalog, for the organizations you work with. Each client can have a separate collection, and the total of a run is shown before you pay."
        image="/img/business.webp"
        imageSide="right"
        action={{ label: "Launchpad", href: "/launchpad" }}
      />
      <Feature
        title="License a catalog for AI"
        description="Register a catalog with an AI policy and a license for each work. AI teams and their software can read the terms through the API."
        image="/img/ai-data.webp"
        imageSide="left"
        action={{ label: "AI data licensing", href: "/services/ai-data" }}
      />
      <Split title="Who this suits">
        <Points items={SUITS} />
      </Split>
      <Stacked id="brief" title="Describe your project" description="Fill in what you know. The button opens a message in your mail app, ready to review and send.">
        <ProjectBrief />
      </Stacked>
    </ContentPage>
  );
}
