import type { Metadata } from "next";
import { ContentPage, PageIntro, Split, Stacked, Text } from "@/components/site/content";
import { LookupForm } from "@/components/site/lookup-form";
import { buildSocialMetadata, canonical } from "@/lib/seo";
import { BERNE_COUNTRIES } from "@/lib/site";

const title = "IP protection";
const description = "A Medialane record is timestamped evidence of who created a work and when, and anyone can check it.";

export const metadata: Metadata = {
  title,
  description,
  alternates: canonical("/ip-protection"),
  ...buildSocialMetadata({ title, description, imageAlt: title }),
};

export default function IpProtectionPage() {
  return (
    <ContentPage>
      <PageIntro title={title} description={description} />

      <Split title="Copyright under the Berne Convention">
        <Text>
          <p>
            Copyright applies from the moment a work is created, in the {BERNE_COUNTRIES} countries of the Berne Convention, with no registration required. Each
            member country protects works from the other members as it protects its own, and protection in one country is independent of protection in the
            others.
          </p>
          <p>A Medialane record adds evidence of authorship: who created the work and when, timestamped when the asset is created.</p>
        </Text>
      </Split>

      <Split title="A record outside Medialane's servers">
        <Text>
          <p>The record is stored on Starknet and on IPFS. It stays valid and readable if Medialane stops operating.</p>
        </Text>
      </Split>

      <Split title="Terms fixed at creation">
        <Text>
          <p>
            License terms are fixed when the asset is created. To offer different terms, the owner creates a new version with its own license, and the original
            terms stay on record.
          </p>
        </Text>
      </Split>

      <Split title="Evidence and the law">
        <Text>
          <p>
            The record is evidence of who declared the work and when. Disputes are settled under the law of each country, as they are for copyright today.
          </p>
          <p>
            Medialane follows the Berne Convention and the WIPO Copyright Treaty, and runs a DMCA procedure for its own interface at{" "}
            <a href="mailto:dmca@medialane.io">dmca@medialane.io</a>. Formal copyright registration and legal advice are outside Medialane&apos;s services.
          </p>
        </Text>
      </Split>

      <Split title="Mediolano">
        <Text>
          <p>
            Registration runs on Mediolano, an independent registration protocol aligned with the Berne Convention that charges no fee. Mediolano is separate
            from Medialane&apos;s commercial services.
          </p>
        </Text>
      </Split>

      <Stacked title="Check a record" description="Paste the link of an asset on medialane.io to read its creator, license and AI policy.">
        <LookupForm />
      </Stacked>
    </ContentPage>
  );
}
