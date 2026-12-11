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
  /** Who the service is for. */
  audience: string;
  /** One concrete example of the service in use. */
  example: string;
  provide: string;
  created: string;
  steps: { title: string; description: string }[];
}

export const LAUNCHPAD_ABOUT = {
  dataTokenization: {
    service: LAUNCHPAD.dataTokenization,
    estimate: "data-tokenization",
    description: "Turns a whole catalog or dataset into digital assets in one operation. Each photo, document, recording or data file gets its own permanent record of author, date, license and AI policy, ready to license, sell or offer for AI training.",
    image: "/img/registration.webp",
    stepsTitle: "Registering a catalog",
    audience: "Archives, museums, publishers, photo and music libraries, research teams and data owners.",
    example: "A museum registers its photographic archive, each image with its author, date and license, ready to license to publishers and AI teams.",
    provide: "The files, a spreadsheet (CSV) describing each item, and the license terms",
    created: "An asset for each item, in the owner's collection and wallet",
    steps: [
      { title: "Choose a collection", description: "An existing collection, or a new one." },
      { title: "Add the catalog", description: "Attach a CSV with one row per item, along with the files it names." },
      { title: "Set the terms", description: "Pick the license, AI policy, territory and royalty for the batch." },
      { title: "Review and pay", description: "The total is shown in credits before payment. Each batch is approved in turn, and the items arrive in the owner's wallet or go to the recipients." },
    ],
  },
  ticketing: {
    service: LAUNCHPAD.ticketing,
    estimate: "tickets",
    description: "Sends tickets for an event to a list of recipients. Each ticket type has its own supply and validity dates.",
    image: "/img/tickets.webp",
    stepsTitle: "Sending tickets",
    audience: "Event organizers, venues, festivals and conferences.",
    example: "A conference sends a ticket to every registered attendee. Holders show it at the door, and transferable tickets can be resold on the marketplace.",
    provide: "Ticket types with their supply and validity dates, and the list of recipients",
    created: "A ticket for each recipient, set as transferable or not",
    steps: [
      { title: "Describe the ticket", description: "Add a name, a description and the artwork." },
      { title: "Set dates and supply", description: "Choose when the ticket is valid and how many exist." },
      { title: "Add the recipients", description: "Paste their email addresses, which identify their accounts." },
      { title: "Review and send", description: "The total is shown in credits before payment. Each ticket goes to its recipient's own wallet." },
    ],
  },
  certificates: {
    service: LAUNCHPAD.certificates,
    estimate: "certificates",
    description: "Sends certificates to a list of recipients. Each one is non-transferable and stays in the recipient's own wallet.",
    image: "/img/certificates.webp",
    stepsTitle: "Issuing certificates",
    audience: "Schools, training providers, event hosts and professional communities.",
    example: "A training provider issues a certificate to every graduate, which employers can verify in seconds without contacting the provider.",
    provide: "The certificate details and the list of recipients",
    created: "A non-transferable certificate for each recipient",
    steps: [
      { title: "Choose a collection", description: "An existing collection, or a new one." },
      { title: "Describe the certificate", description: "Add a name, what it certifies and the artwork." },
      { title: "Add the recipients", description: "Paste their email addresses, which identify their accounts." },
      { title: "Review and issue", description: "The total is shown in credits before payment. Each certificate goes to the recipient's wallet." },
    ],
  },
} as const satisfies Record<keyof typeof LAUNCHPAD, LaunchpadAbout>;
