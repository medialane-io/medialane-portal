import type { EstimateService } from "./estimate";
import { LAUNCHPAD, type LaunchpadService } from "./services";

export interface LaunchpadAbout {
  service: LaunchpadService;
  estimate: EstimateService;
  image: string;
  description: string;
  steps: { title: string; description: string }[];
}

export const LAUNCHPAD_ABOUT = {
  dataTokenization: {
    service: LAUNCHPAD.dataTokenization,
    estimate: "data-tokenization",
    image: "/img/registration.webp",
    description: "Register a catalog in one run. Each item is created in your own collection, with its author, date and license terms on record.",
    steps: [
      { title: "Choose a collection", description: "Use one you already own or create a new one." },
      { title: "Add the catalog", description: "Attach a CSV with one row per item, along with the files it names." },
      { title: "Set the terms", description: "Pick the license, AI policy, territory and royalty for the run." },
      { title: "Review and run", description: "The total is shown in credits before you pay. You approve each batch, and the items arrive in your wallet or go to your recipients." },
    ],
  },
  ticketing: {
    service: LAUNCHPAD.ticketing,
    estimate: "tickets",
    image: "/img/tickets.webp",
    description: "Create tickets for an event and send them to a list of recipients. Each ticket type has its own supply and validity dates.",
    steps: [
      { title: "Describe the ticket", description: "Add a name, a description and the artwork." },
      { title: "Set dates and supply", description: "Choose when the ticket is valid and how many exist." },
      { title: "Add the recipients", description: "Paste their email addresses, which identify their accounts." },
      { title: "Review and send", description: "The total is shown in credits before you pay. Each ticket goes to its recipient's own wallet." },
    ],
  },
  certificates: {
    service: LAUNCHPAD.certificates,
    estimate: "certificates",
    image: "/img/certificates.webp",
    description: "Issue certificates to a list of people. Each one is non-transferable and stays in the recipient's own wallet.",
    steps: [
      { title: "Choose a collection", description: "Use one you already own or create a new one." },
      { title: "Describe the certificate", description: "Add a name, what it certifies and the artwork." },
      { title: "Add the recipients", description: "Paste their email addresses, which identify their accounts." },
      { title: "Review and issue", description: "The total is shown in credits before you pay. Each certificate goes to the recipient's wallet." },
    ],
  },
} as const satisfies Record<keyof typeof LAUNCHPAD, LaunchpadAbout>;
