import {
  Bot,
  Code,
  Database,
  DoorOpen,
  EyeOff,
  FileCog,
  Gem,
  Globe,
  HandCoins,
  Lock,
  Percent,
  Scale,
  ScanEye,
  ShieldCheck,
  UserCheck,
  Zap,
  type LucideIcon,
} from "lucide-react";
import { CONSUMER_APP_URL, DOCS_URL } from "@/lib/site";

type Feature = { icon: LucideIcon; title: string; description: string };

export const FEATURE_GROUPS: { title: string; hue: string; features: Feature[] }[] = [
  {
    title: "Programmable IP",
    hue: "var(--brand-orange)",
    features: [
      { icon: FileCog, title: "Terms on every asset", description: "License, AI policy and royalty are recorded with each asset." },
      { icon: Bot, title: "AI policy", description: "Every asset states what AI systems may do with it." },
      { icon: Zap, title: "Paid at the sale", description: "Sales pay the owner in the same transaction." },
      { icon: HandCoins, title: "Creators Fund", description: "The 1% platform fee goes to the Creators Fund." },
    ],
  },
  {
    title: "Protection",
    hue: "var(--brand-rose)",
    features: [
      { icon: Scale, title: "Berne Convention", description: "Copyright applies in 181 countries, and each asset records its authorship." },
      { icon: Gem, title: "Permanent records", description: "Assets are recorded on Starknet, with metadata on IPFS." },
      { icon: Globe, title: "Public network", description: "Assets and ownership live on a public, decentralized network." },
      { icon: Database, title: "The chain as the record", description: "The platform's data is built from the public chain." },
    ],
  },
  {
    title: "Privacy and security",
    hue: "var(--brand-purple)",
    features: [
      { icon: EyeOff, title: "Privacy by design", description: "You choose what you share." },
      { icon: UserCheck, title: "Your own wallet", description: "Assets and payments stay in the owner's wallet." },
      { icon: ScanEye, title: "Minimal personal data", description: "The platform keeps as little personal data as it can." },
      { icon: ShieldCheck, title: "STARK proofs", description: "Every transaction is proven and verified on Ethereum." },
    ],
  },
  {
    title: "Open protocol",
    hue: "var(--brand-blue)",
    features: [
      { icon: DoorOpen, title: "Permissionless", description: "Open to people and AI agents alike." },
      { icon: Percent, title: "Fee-free contracts", description: "The smart contracts charge no fees." },
      { icon: Lock, title: "Fixed contracts", description: "Once deployed, the rules stay as written." },
      { icon: Code, title: "Open source", description: "The code is public under the MIT license." },
    ],
  },
];

export const LINK_GROUPS: { title: string; links: { label: string; href: string }[] }[] = [
  {
    title: "Services",
    links: [
      { label: "Tokenization", href: "/tokenization" },
      { label: "IP protection", href: "/ip-protection" },
      { label: "Content licensing", href: "/licensing" },
      { label: "Data for AI training", href: "/ai-data" },
      { label: "Monetization", href: "/monetization" },
      { label: "Global markets", href: "/global-markets" },
      { label: "All services", href: "/services" },
    ],
  },
  {
    title: "Launchpad",
    links: [
      { label: "Data Tokenization", href: "/launchpad/data-tokenization" },
      { label: "IP Ticketing", href: "/launchpad/ip-ticketing" },
      { label: "Certificate Emission", href: "/launchpad/certificate-emission" },
      { label: "Launchpad", href: "/launchpad" },
    ],
  },
  {
    title: "Build",
    links: [
      { label: "Developers", href: "/developers" },
      { label: "AI agents", href: "/agents" },
      { label: "Pricing", href: "/pricing" },
      { label: "API reference", href: `${DOCS_URL}/dev/api` },
      { label: "SDK", href: `${DOCS_URL}/dev/sdk` },
      { label: "Account", href: "/account" },
    ],
  },
  {
    title: "Medialane",
    links: [
      { label: "Open infrastructure", href: "/infrastructure" },
      { label: "Look up an asset", href: "/lookup" },
      { label: "Contact", href: "/contact" },
      { label: "Documentation", href: DOCS_URL },
      { label: "Medialane DAO", href: `${DOCS_URL}/dao` },
      { label: "medialane.io", href: CONSUMER_APP_URL },
    ],
  },
  {
    title: "Follow",
    links: [
      { label: "X", href: "https://x.com/medialane_io" },
      { label: "YouTube", href: "https://www.youtube.com/@MedialaneIO" },
      { label: "Instagram", href: "https://www.instagram.com/medialane_io/" },
      { label: "Telegram", href: "https://t.me/IntegrityWeb" },
      { label: "GitHub", href: "https://github.com/medialane-io" },
    ],
  },
];
