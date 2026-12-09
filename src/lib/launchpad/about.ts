import type { EstimateService } from "./estimate";
import { LAUNCHPAD, type LaunchpadService } from "./services";

export interface LaunchpadAbout {
  service: LaunchpadService;
  estimate: EstimateService;
  description: string;
  /** The photo for the service, on the Launchpad and on the service's own page. */
  image: string;
  /** The heading over the service's steps. */
  stepsTitle: string;
  provide: string;
  created: string;
  steps: { title: string; description: string }[];
}

export const LAUNCHPAD_ABOUT = {
  dataTokenization: {
    service: LAUNCHPAD.dataTokenization,
    estimate: "data-tokenization",
    description: "Registers a catalog or dataset as assets in your own collection, with the author, date and license terms of each item on record.",
    image: "/img/registration.webp",
    stepsTitle: "Registering a catalog",
    provide: "Files, a CSV describing them, and the terms for the batch, up to 500 items",
    created: "An asset for each item, in your collection and your wallet",
    steps: [
      { title: "Choose a collection", description: "Use one you already own or create a new one." },
      { title: "Add the catalog", description: "Attach a CSV with one row per item, along with the files it names." },
      { title: "Set the terms", description: "Pick the license, AI policy, territory and royalty for the batch." },
      { title: "Review and pay", description: "The total is shown in credits before you pay. You approve each batch, and the items arrive in your wallet or go to your recipients." },
    ],
  },
  ticketing: {
    service: LAUNCHPAD.ticketing,
    estimate: "tickets",
    description: "Sends tickets for an event to a list of recipients. Each ticket type has its own supply and validity dates.",
    image: "/img/tickets.webp",
    stepsTitle: "Sending tickets",
    provide: "Ticket types with their supply and validity dates, and a list of up to 500 recipients",
    created: "A ticket for each recipient, set as transferable or not",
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
    description: "Sends certificates to a list of recipients. Each one is non-transferable and stays in the recipient's own wallet.",
    image: "/img/certificates.webp",
    stepsTitle: "Issuing certificates",
    provide: "The certificate details and a list of up to 500 recipients",
    created: "A non-transferable certificate for each recipient",
    steps: [
      { title: "Choose a collection", description: "Use one you already own or create a new one." },
      { title: "Describe the certificate", description: "Add a name, what it certifies and the artwork." },
      { title: "Add the recipients", description: "Paste their email addresses, which identify their accounts." },
      { title: "Review and issue", description: "The total is shown in credits before you pay. Each certificate goes to the recipient's wallet." },
    ],
  },
} as const satisfies Record<keyof typeof LAUNCHPAD, LaunchpadAbout>;
