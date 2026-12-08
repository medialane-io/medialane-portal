import type { Metadata } from "next";
import { LAUNCHPAD_ABOUT } from "@/lib/launchpad/about";
import { canonical, buildSocialMetadata } from "@/lib/seo";
import { ServiceDetailPage, type ServiceDetailContent } from "@/components/services/service-detail-page";
import { SERVICES } from "@/lib/services-content";
import { DOCS_URL } from "@/lib/site";

const { service, description, steps } = LAUNCHPAD_ABOUT.ticketing;
const { title } = SERVICES["tickets"];

export const metadata: Metadata = {
  title,
  description,
  alternates: canonical("/services/tickets"),
  ...buildSocialMetadata({ title, description, imageAlt: title }),
};

const content: ServiceDetailContent = {
  slug: "tickets",
  description,
  cta: { label: "Open IP Ticketing", href: service.href },
  steps,
  example: {
    title: "a concert with 300 tickets",
    description: "A venue sends tickets to the people who signed up for a show. In this example, everyone on the list needs a wallet.",
    image: "/img/music.webp",
    rows: [
      { label: "Tickets", value: "300" },
      { label: "Valid", value: "On the day of the show" },
      { label: "Royalty on resales", value: "5%" },
      { label: "Each recipient receives", value: "A ticket in their own wallet" },
    ],
    run: { service: "tickets", count: 300, newCollection: true, newWallets: 300 },
  },
  details: [
    { title: "Recipients", description: "A wallet is created for anyone who needs one, linked to their email address." },
    { title: "Validity", description: "A ticket can have a start date and an end date. Its page shows whether it is upcoming, happening now or ended." },
    { title: "Supply", description: "The number of tickets is fixed when the ticket type is created. Left empty, it matches the recipient list." },
    { title: "Resale", description: "Holders can sell a ticket on the marketplace, and the organizer can set a royalty of up to 50%." },
    { title: "Groups", description: "Tickets are kept in a group, which can be used again for later events." },
  ],
  questions: [
    { question: "How do recipients open their ticket?", answer: "They sign in to medialane.io with the email address on the list, and the ticket is in their portfolio." },
    { question: "How is a ticket checked?", answer: "Who holds a ticket and its validity dates can be read from the chain. Apps can make the same check through the API." },
    { question: "How many recipients can one run include?", answer: "Up to 500. More can be added in another run." },
    { question: "Can the dates be changed later?", answer: "The dates and supply are permanent once the ticket type is created, so it helps to review them first." },
  ],
  related: ["certificates", "club", "tokenize"],
  guide: { label: "IP Ticketing guide", href: `${DOCS_URL}/learn/ip-ticketing` },
};

export default function ServicesTicketsPage() {
  return <ServiceDetailPage content={content} />;
}
