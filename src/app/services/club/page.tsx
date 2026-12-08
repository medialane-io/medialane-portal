import type { Metadata } from "next";
import { canonical, buildSocialMetadata } from "@/lib/seo";
import { ServiceDetailPage, type ServiceDetailContent } from "@/components/services/service-detail-page";
import { CONSUMER_APP_URL, DOCS_URL } from "@/lib/site";

const title = "Clubs";
const description =
  "Run a membership program with cards that members own. Each tier has its own supply and can have validity dates.";

export const metadata: Metadata = {
  title,
  description,
  alternates: canonical("/services/club"),
  ...buildSocialMetadata({ title, description, imageAlt: title }),
};

const content: ServiceDetailContent = {
  title,
  description,
  cta: { label: "Create on medialane.io", href: `${CONSUMER_APP_URL}/launchpad` },
  image: "/img/clubs.webp",
  steps: [
    { title: "Create the club", description: "Add a name and a cover image." },
    { title: "Add tiers", description: "Give each tier its artwork, supply and royalty. Dates are optional." },
    { title: "Issue cards", description: "Send cards to members, or list them for sale." },
    { title: "Recognize members", description: "Anyone holding a card within its dates counts as a member." },
  ],
  details: [
    { title: "Tiers", description: "A club can have several, such as supporter and patron." },
    { title: "Season passes", description: "A pass can be sold before the period it covers. Membership begins on the start date." },
    { title: "Lifetime cards", description: "A tier with no dates gives membership for as long as the card is held." },
    { title: "Resale", description: "Members can sell their card on the marketplace, and the creator's royalty applies." },
    { title: "Access", description: "Apps can check membership onchain before opening content or perks." },
  ],
  questions: [
    { question: "How are cards sold?", answer: "They are listed on the marketplace like other assets, at a price the creator chooses." },
    { question: "What happens when a card is sold?", answer: "Membership moves to the new holder." },
    { question: "How does a membership renew?", answer: "A card keeps the dates it was created with. A new season can be added as a new tier." },
  ],
  links: [
    { label: "IP Club guide", href: `${DOCS_URL}/learn/ip-club` },
    { label: "IP Ticketing", href: "/services/tickets" },
    { label: "How it works", href: "/platform" },
    { label: "Developers", href: "/developers" },
  ],
};

export default function ServicesClubPage() {
  return <ServiceDetailPage content={content} />;
}
