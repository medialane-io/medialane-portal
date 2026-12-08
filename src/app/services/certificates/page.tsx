import type { Metadata } from "next";
import { canonical, buildSocialMetadata } from "@/lib/seo";
import { ServiceDetailPage, type ServiceDetailContent } from "@/components/services/service-detail-page";
import { DOCS_URL } from "@/lib/site";

const title = "Certificate Emission";
const description =
  "Issue certificates to a list of people. Each one is non-transferable and stays in the recipient's own wallet.";

export const metadata: Metadata = {
  title,
  description,
  alternates: canonical("/services/certificates"),
  ...buildSocialMetadata({ title, description, imageAlt: title }),
};

const content: ServiceDetailContent = {
  title,
  description,
  cta: { label: "Open Certificate Emission", href: "/launchpad/certificate-emission" },
  image: "/img/certificates.jpg",
  steps: [
    { title: "Choose a collection", description: "Use one you already own or create a new one." },
    { title: "Describe the certificate", description: "Add a name, what it certifies and the artwork." },
    { title: "Add the recipients", description: "Paste their email addresses." },
    { title: "Review and issue", description: "The total is shown in credits before you pay. Each certificate goes to the recipient's wallet." },
  ],
  details: [
    { title: "Recipients", description: "A wallet is created for anyone who needs one, linked to their email address." },
    { title: "Ownership", description: "A certificate stays with the person it was issued to. The holder can choose to remove it." },
    { title: "Verification", description: "Anyone can look up a certificate onchain and see who issued it and which wallet holds it." },
    { title: "Terms", description: "A license and an AI policy for the artwork are recorded with the certificate." },
  ],
  questions: [
    { question: "How do recipients see their certificate?", answer: "They sign in to medialane.io with the email address on the list. The issuer lets recipients know it is there." },
    { question: "Can one person receive several certificates?", answer: "Each collection holds one certificate per person. A second course or event can use its own collection." },
    { question: "Can I add people later?", answer: "Yes. New recipients can be added to the same collection in another run." },
    { question: "How many people can one run include?", answer: "Up to 500." },
  ],
  links: [
    { label: "Certificate Emission guide", href: `${DOCS_URL}/learn/certificate-emission` },
    { label: "Credentials for organizations", href: "/services/tokenize" },
    { label: "IP Ticketing", href: "/services/tickets" },
    { label: "Pricing", href: "/pricing" },
  ],
};

export default function ServicesCertificatesPage() {
  return <ServiceDetailPage content={content} />;
}
