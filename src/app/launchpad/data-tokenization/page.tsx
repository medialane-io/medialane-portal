import type { Metadata } from "next";
import { DataTokenizationTask } from "@/components/launchpad/data-tokenization-task";
import { LaunchpadServicePage } from "@/components/launchpad/launchpad-service-page";
import { LAUNCHPAD_ABOUT } from "@/lib/launchpad/about";
import { buildSocialMetadata, canonical } from "@/lib/seo";

const { service, description } = LAUNCHPAD_ABOUT.dataTokenization;

export const metadata: Metadata = {
  title: service.label,
  description,
  alternates: canonical(service.href),
  ...buildSocialMetadata({ title: service.label, description, imageAlt: service.label }),
};

export default function DataTokenizationPage() {
  return (
    <LaunchpadServicePage about="dataTokenization">
      <DataTokenizationTask />
    </LaunchpadServicePage>
  );
}
