import { CodeSample } from "@/components/site/code-sample";
import { CollectionGallery } from "@/components/site/collection-gallery";
import { ContentPage, Facts, Feature, Figures, PageIntro, PhotoLinks, Questions, Split, Stacked, TextLink } from "@/components/site/content";
import { LIST_COLLECTIONS } from "@/lib/code-samples";
import { EXAMPLE_ASSET } from "@/lib/example-asset";
import { liveCollections, liveFigures } from "@/lib/live-data";
import { photoLinks } from "@/lib/services-content";
import { BERNE_COUNTRIES, CONSUMER_APP_URL } from "@/lib/site";

const VISITORS = [
  {
    title: "Businesses and organizations",
    description: "Issue certificates, tickets and membership cards, or register a catalog with its license terms.",
    href: "/services/tokenize",
    image: "/img/business.webp",
  },
  {
    title: "Creators",
    description: "Turn a work into an asset, then sell it, license it or release it in editions.",
    href: "/platform",
    image: "/img/video-creator.webp",
  },
  {
    title: "Developers",
    description: "Create assets and read onchain data with an API and a TypeScript SDK.",
    href: "/developers",
    image: "/img/developers.webp",
  },
  {
    title: "Partners",
    description: "Bring tokenization and licensing to your own product or to your clients.",
    href: "/infrastructure",
    image: "/img/sponsorship.webp",
  },
];

const QUESTIONS = [
  {
    question: "What does it cost?",
    answer: "The Launchpad and the API use credits, and one credit costs $0.01. The Launchpad shows the total of a run before you pay. Creating and listing on medialane.io is free.",
  },
  {
    question: "How do people receive what I send?",
    answer: "Each asset goes to the recipient's own wallet, and a wallet is created for anyone who needs one. They sign in to medialane.io with the email address on your list to see it.",
  },
  {
    question: "What can be registered?",
    answer: "Audio, video, art, photography, documents and publications are among the supported types. A file can be up to 90 MB.",
  },
  {
    question: "Where is the record kept?",
    answer: "Files and metadata are stored on IPFS, and each asset is recorded on Starknet. Anyone can look up the record.",
  },
];

export async function HomePage() {
  const [figures, collections] = await Promise.all([liveFigures(), liveCollections(6)]);

  return (
    <ContentPage>
      <PageIntro
        title="Tokenize and monetize intellectual property"
        description="Register creative work with its author and license terms, then sell it or license it. The Launchpad also issues tickets and certificates, and the API brings these services into other products."
        image="/img/creator-studio.webp"
        primary={{ label: "Open the Launchpad", href: "/launchpad" }}
        secondary={{ label: "How it works", href: "/platform" }}
      />

      <Stacked title="Where to start">
        <PhotoLinks items={VISITORS} columns={2} />
      </Stacked>

      <Stacked title="Launchpad services" description="These run on this portal and are paid with credits.">
        <PhotoLinks items={photoLinks(["data-tokenization", "tickets", "certificates"])} columns={3} />
      </Stacked>

      {figures || collections.length > 0 ? (
        <Stacked title="On Medialane today" description="Collections from creators and communities, open to anyone on medialane.io.">
          {figures ? (
            <Figures
              items={[
                { value: figures.collections.toLocaleString("en-US"), label: "Collections on Medialane" },
                { value: figures.assets.toLocaleString("en-US"), label: "Assets on Medialane" },
              ]}
            />
          ) : null}
          <CollectionGallery collections={collections} />
        </Stacked>
      ) : null}

      <Feature
        title="What an asset records"
        description={`Each asset keeps its author, date and license terms, and anyone can read them. The record is built for the Berne Convention, which covers ${BERNE_COUNTRIES} countries. These are the terms of NY #5, a photograph.`}
        image={EXAMPLE_ASSET.image}
        alt={EXAMPLE_ASSET.alt}
        imageSide="right"
        action={{ label: "View this asset", href: EXAMPLE_ASSET.href }}
      >
        <Facts rows={EXAMPLE_ASSET.terms} />
      </Feature>

      <Split title="Build on the API" description="The services on this portal are also available to your own code. You can create an API key in your account.">
        <div className="space-y-6">
          <CodeSample samples={LIST_COLLECTIONS} />
          <div className="flex flex-wrap gap-x-6 gap-y-3 text-[0.9375rem] font-medium">
            <TextLink href="/developers">Developers</TextLink>
            <TextLink href="/agents">AI agents</TextLink>
            <TextLink href="/account">Get an API key</TextLink>
            <TextLink href={CONSUMER_APP_URL}>Open medialane.io</TextLink>
          </div>
        </div>
      </Split>

      <Questions items={QUESTIONS} />
    </ContentPage>
  );
}
