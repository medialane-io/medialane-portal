import type { Metadata } from "next";
import { IpTicketingTask } from "@/components/launchpad/ip-ticketing-task";
import { LaunchpadServicePage } from "@/components/launchpad/launchpad-service-page";
import { LAUNCHPAD_ABOUT } from "@/lib/launchpad/about";
import { buildSocialMetadata, canonical } from "@/lib/seo";

const { service, description } = LAUNCHPAD_ABOUT.ticketing;

export const metadata: Metadata = {
  title: service.label,
  description,
  alternates: canonical(service.href),
  ...buildSocialMetadata({ title: service.label, description, imageAlt: service.label }),
};

export default function IpTicketingPage() {
  return (
    <LaunchpadServicePage about="ticketing">
      <IpTicketingTask />
    </LaunchpadServicePage>
  );
}
