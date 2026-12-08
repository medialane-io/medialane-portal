import type { Metadata } from "next";
import { canonical, buildSocialMetadata } from "@/lib/seo";
import { ServiceDetailPage, type ServiceDetailContent } from "@/components/services/service-detail-page";
import { DOCS_URL } from "@/lib/site";

const title = "IP Ticketing";
const description =
  "Create tickets for an event and send them to a guest list. Each ticket type has its own supply and validity dates.";

export const metadata: Metadata = {
  title,
  description,
  alternates: canonical("/services/tickets"),
  ...buildSocialMetadata({ title, description, imageAlt: title }),
};

const content: ServiceDetailContent = {
  title,
  description,
  cta: { label: "Open IP Ticketing", href: "/launchpad/ip-ticketing" },
  image: "/img/tickets.jpg",
  steps: [
    { title: "Describe the ticket", description: "Add a name, a description and the artwork." },
    { title: "Set dates and supply", description: "Choose when the ticket is valid and how many exist." },
    { title: "Add the guest list", description: "Paste your guests' email addresses." },
    { title: "Review and send", description: "The total is shown in credits before you pay. Each guest's ticket goes to their own wallet." },
  ],
  details: [
    { title: "Guests", description: "A wallet is created for any guest who needs one, linked to their email address." },
    { title: "Validity", description: "A ticket can have a start date and an end date. Its page shows whether it is upcoming, happening now or ended." },
    { title: "Supply", description: "The number of tickets is fixed when the ticket type is created. Left empty, it matches the guest list." },
    { title: "Resale", description: "Holders can sell a ticket on the marketplace, and the organizer can set a royalty of up to 50%." },
    { title: "Groups", description: "Tickets are kept in a group, which can be used again for later events." },
  ],
  questions: [
    { question: "How do guests open their ticket?", answer: "They sign in to medialane.io with the email address on the guest list. The organizer lets guests know their ticket is there." },
    { question: "How is a ticket checked?", answer: "Who holds a ticket and its validity dates can be read from the chain. Apps can make the same check through the API." },
    { question: "How many guests can one run include?", answer: "Up to 500. More guests can be added in another run." },
    { question: "Can the dates be changed later?", answer: "The dates and supply are permanent once the ticket type is created, so it helps to review them first." },
  ],
  links: [
    { label: "IP Ticketing guide", href: `${DOCS_URL}/learn/ip-ticketing` },
    { label: "Tickets on the marketplace", href: `${DOCS_URL}/learn/ip-tickets` },
    { label: "Clubs", href: "/services/club" },
    { label: "Pricing", href: "/pricing" },
  ],
};

export default function ServicesTicketsPage() {
  return <ServiceDetailPage content={content} />;
}
