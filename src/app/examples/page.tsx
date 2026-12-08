import type { Metadata } from "next";
import { CollectionGallery } from "@/components/site/collection-gallery";
import { ContentPage, PageIntro, Rows, Stacked } from "@/components/site/content";
import { liveCollections } from "@/lib/live-data";
import { buildSocialMetadata, canonical } from "@/lib/seo";
import { CONSUMER_APP_URL } from "@/lib/site";

const title = "Examples";
const description = "Collections on Medialane from creators and communities. Each one opens on medialane.io, where its items can be viewed.";

export const metadata: Metadata = {
  title,
  description,
  alternates: canonical("/examples"),
  ...buildSocialMetadata({ title, description, imageAlt: "Collections on Medialane" }),
};

const CREATE = [
  { title: "Register a catalog", description: "Create many items in one run, with the license terms recorded for each one.", href: "/services/data-tokenization" },
  { title: "Release editions or a drop", description: "Offer a work in a set number of copies, or open a collection for a set period.", href: "/services/nfteditions" },
  { title: "Create a single work", description: "Upload a file on medialane.io and choose its license.", href: `${CONSUMER_APP_URL}/launchpad` },
];

export default async function ExamplesPage() {
  const collections = await liveCollections(50);

  return (
    <ContentPage>
      <PageIntro title={title} description={description} primary={{ label: "Open medialane.io", href: CONSUMER_APP_URL }} secondary={{ label: "Look up an asset", href: "/lookup" }} />
      {collections.length > 0 ? (
        <Stacked title="Featured collections">
          <CollectionGallery collections={collections} />
        </Stacked>
      ) : (
        <Stacked title="Examples could not be loaded right now" description="The collections can also be viewed on medialane.io." />
      )}
      <Stacked title="Create your own">
        <Rows items={CREATE} />
      </Stacked>
    </ContentPage>
  );
}
