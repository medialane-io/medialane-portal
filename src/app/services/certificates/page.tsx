import type { Metadata } from "next";
import { LAUNCHPAD_ABOUT } from "@/lib/launchpad/about";
import { canonical, buildSocialMetadata } from "@/lib/seo";
import { ServiceDetailPage, type ServiceDetailContent } from "@/components/services/service-detail-page";
import { SERVICES } from "@/lib/services-content";
import { DOCS_URL } from "@/lib/site";

const { service, description, steps } = LAUNCHPAD_ABOUT.certificates;
const { title } = SERVICES["certificates"];

export const metadata: Metadata = {
  title,
  description,
  alternates: canonical("/services/certificates"),
  ...buildSocialMetadata({ title, description, imageAlt: title }),
};

const content: ServiceDetailContent = {
  slug: "certificates",
  description,
  cta: { label: "Open Certificate Emission", href: service.href },
  steps,
  example: {
    title: "a course with 80 graduates",
    description: "A school issues a certificate to everyone who finished a course. In this example, everyone on the list needs a wallet.",
    image: "/img/business.webp",
    rows: [
      { label: "Certificates", value: "80" },
      { label: "Collection", value: "One for the course" },
      { label: "Transfers", value: "Non-transferable" },
      { label: "Each graduate receives", value: "A certificate in their own wallet" },
    ],
    run: { service: "certificates", count: 80, newCollection: true, newWallets: 80 },
  },
  details: [
    { title: "Recipients", description: "A wallet is created for anyone who needs one, linked to their email address." },
    { title: "Ownership", description: "A certificate stays with the person it was issued to. The holder can choose to remove it." },
    { title: "Verification", description: "Anyone can look up a certificate onchain and see who issued it and which wallet holds it." },
    { title: "Terms", description: "A license and an AI policy for the artwork are recorded with the certificate." },
  ],
  questions: [
    { question: "How do recipients see their certificate?", answer: "They sign in to medialane.io with the email address on the list." },
    { question: "Can one person receive several certificates?", answer: "Each collection holds one certificate per person. A second course or event can use its own collection." },
    { question: "Can I add people later?", answer: "Yes. New recipients can be added to the same collection in another run." },
    { question: "How many people can one run include?", answer: "Up to 500." },
  ],
  related: ["tokenize", "tickets", "club"],
  guide: { label: "Certificate Emission guide", href: `${DOCS_URL}/learn/certificate-emission` },
};

export default function ServicesCertificatesPage() {
  return <ServiceDetailPage content={content} />;
}
