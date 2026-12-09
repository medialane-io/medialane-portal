import type { Question } from "@/components/site/content";

export const ANSWERS = {
  types: {
    question: "What can be registered?",
    answer: "Audio, video, art, photography, documents and publications are among the supported types.",
  },
  fileSize: { question: "How large can a file be?", answer: "Up to 90 MB." },
  single: { question: "Can I register a single work?", answer: "Yes. A run can have one item, and single works can also be created on medialane.io." },
  catalog: { question: "Can a whole catalog be tokenized?", answer: "Yes. Data Tokenization creates many assets in one run, with license terms recorded for each item." },
  runItems: { question: "How many items fit in one run?", answer: "Up to 500. A larger catalog can be split into several runs that use the same collection." },
  record: { question: "Where is the record kept?", answer: "Files and metadata are stored on IPFS, and each asset is recorded on Starknet. Anyone can look up the record." },
  publicFiles: {
    question: "Is the work public once registered?",
    answer: "Yes. Files and metadata on IPFS can be opened by anyone with the address, so confidential material is best kept out.",
  },
  approval: { question: "Who approves what is issued?", answer: "You do, with the passkey on your wallet." },
  pause: { question: "Can I stop a run and continue later?", answer: "Yes. Progress is saved in the Launchpad. If you cancel a run, the credits it has left are refunded." },

  currencies: { question: "Which currencies can buyers use?", answer: "STRK, ETH, USDC, USDT and WBTC. Prices are also shown in US dollars." },
  editionRoyalties: { question: "Can editions earn royalties?", answer: "Yes. The creator can set a royalty that applies when a copy is resold on the marketplace." },
  dropPrice: { question: "Can a drop's price change after launch?", answer: "The sale terms are fixed at launch. The creator can still update the list of who can mint." },
  cardSales: { question: "How are membership cards sold?", answer: "They are listed on the marketplace like other assets, at a price the creator chooses." },
  cardResale: { question: "What happens when a membership card is sold?", answer: "Membership moves to the new holder." },
  renewal: { question: "How does a membership renew?", answer: "A card keeps the dates it was created with. A new season can be added as a new tier." },
  withdrawBid: { question: "Can a sponsor withdraw a bid?", answer: "Yes, at any time before it is accepted." },
  soldBeforeAnswer: { question: "What if a work is sold before a sponsorship proposal is answered?", answer: "The new owner decides." },

  receiving: {
    question: "How do people receive what I send?",
    answer: "Each asset goes to the recipient's own wallet. They sign in to medialane.io with the email address on your list to see it.",
  },
  recipientWallets: {
    question: "Do recipients need a wallet?",
    answer: "A wallet is created for anyone on a Launchpad list who needs one. People who already have an account receive the asset in the wallet they have.",
  },
  runRecipients: { question: "How many recipients can one run include?", answer: "Up to 500. More can be added in another run." },
  ticketCheck: { question: "How is a ticket checked?", answer: "Who holds a ticket and its validity dates can be read from the chain. Apps can make the same check through the API." },
  ticketDates: { question: "Can a ticket's dates be changed later?", answer: "The dates and supply are permanent once the ticket type is created, so it helps to review them first." },
  severalCertificates: {
    question: "Can one person receive several certificates?",
    answer: "Each collection holds one certificate per person. A second course or event can use its own collection.",
  },
  addPeople: { question: "Can I add people to a certificate later?", answer: "Yes. New recipients can be added to the same collection in another run." },

  buyerRights: {
    question: "What can a buyer do with the work?",
    answer: "The license recorded with the asset describes it. The terms can be read on the asset's page before buying.",
  },
  changeTerms: { question: "Can the license terms be changed later?", answer: "The record is permanent, so it helps to review the terms before creating the asset." },
  itemTerms: { question: "Can items in a catalog have different terms?", answer: "Terms apply to the whole run. Items that need other terms can go in a separate run." },
  copyright: {
    question: "Is registration needed to have copyright?",
    answer: "Copyright starts when a work is created. Registration here gives you evidence of authorship and date, which can help in a dispute.",
  },
  aiBlock: {
    question: "Does the AI policy block AI systems?",
    answer: "The policy is a public statement of the owner's terms. Following it is up to the people who run the AI system, and the record shows what the terms were.",
  },
  aiPolicies: { question: "Can works have different AI policies?", answer: "Yes. Each run has one policy, so works that need another can go in a separate run." },
  otherTerms: { question: "Can a buyer ask for other terms?", answer: "On medialane.io, anyone can propose a license and a fee to the creator of a work." },

  cost: {
    question: "What does it cost?",
    answer: "The Launchpad and the API use credits, and one credit costs $0.01. The Launchpad shows the total of a run before you pay.",
  },
  consumerCost: { question: "What does medialane.io cost?", answer: "Creating and listing on medialane.io is free. A 1% fee applies to completed sales and goes to the creators fund." },
  unusedCredits: { question: "What happens to credits a run does not use?", answer: "They are refunded to your balance when the run ends or is cancelled." },
  dropFee: { question: "Who pays the platform fee on a drop?", answer: "The collector. It is added to the price and shown before they confirm." },
  sponsorshipFee: { question: "What is the fee on a sponsorship?", answer: "A 1% platform fee applies when a bid or proposal is accepted. It goes to the creators fund." },

  apiKey: { question: "How do I get an API key?", answer: "Sign in to the portal and create one in your account. Calls made with the key use your credits." },
  agentPayment: { question: "How do AI agents pay?", answer: "Payments use x402, an open standard for paying over the web. They are made in USDC on Starknet." },
  agentPrices: { question: "Are prices different for AI agents?", answer: "Agents and people pay the same prices, which are listed on the pricing page." },
  agentServices: { question: "How does an agent find the services?", answer: "The service registry in the SDK describes each service and its actions as structured data." },
} satisfies Record<string, Question>;

export type QuestionId = keyof typeof ANSWERS;

export const questions = (...ids: QuestionId[]): Question[] => ids.map((id) => ANSWERS[id]);

export const TOPICS: { title: string; ids: QuestionId[] }[] = [
  { title: "Getting started", ids: ["types", "fileSize", "single", "catalog", "runItems", "record", "publicFiles", "approval", "pause"] },
  { title: "Creating and earning", ids: ["currencies", "editionRoyalties", "dropPrice", "cardSales", "cardResale", "renewal", "withdrawBid", "soldBeforeAnswer"] },
  { title: "Sending to recipients", ids: ["receiving", "recipientWallets", "runRecipients", "ticketCheck", "ticketDates", "severalCertificates", "addPeople"] },
  { title: "Licenses and AI", ids: ["buyerRights", "changeTerms", "itemTerms", "copyright", "aiBlock", "aiPolicies", "otherTerms"] },
  { title: "Costs", ids: ["cost", "consumerCost", "unusedCredits", "dropFee", "sponsorshipFee"] },
  { title: "Developers and AI agents", ids: ["apiKey", "agentPayment", "agentPrices", "agentServices"] },
];
