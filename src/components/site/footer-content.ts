import {
  Bot,
  Code,
  Database,
  DoorOpen,
  EyeOff,
  FileCog,
  Fingerprint,
  Gem,
  Globe,
  HandCoins,
  Lock,
  Percent,
  Scale,
  ScanEye,
  ShieldCheck,
  Zap,
  type LucideIcon,
} from "lucide-react";
import { CONSUMER_APP_URL, DOCS_URL } from "@/lib/site";

type Feature = { icon: LucideIcon; title: string; description: string };

export const FEATURE_GROUPS: { title: string; hue: string; features: Feature[] }[] = [
  {
    title: "For creators",
    hue: "var(--brand-orange)",
    features: [
      { icon: HandCoins, title: "99% to creators and owners", description: "The 1% fee goes to the Creator Fund Airdrop." },
      { icon: Zap, title: "Paid at the sale", description: "Sales pay out directly, the moment they complete." },
      { icon: FileCog, title: "Programmable IP", description: "Licensing terms and rights are stored with the assets." },
      { icon: Bot, title: "AI policy", description: "Every asset declares what AI may do with it." },
    ],
  },
  {
    title: "Protection",
    hue: "var(--brand-rose)",
    features: [
      { icon: Scale, title: "IP protection compliance", description: "Authorship and license are protected under international laws." },
      { icon: Gem, title: "Immutable assets", description: "Assets are stored onchain, with licensing and metadata on IPFS." },
      { icon: Globe, title: "Censorship resistance", description: "Assets and ownership live onchain on decentralized networks." },
      { icon: Database, title: "Onchain as the source of truth", description: "Everything reads directly onchain." },
    ],
  },
  {
    title: "Privacy and security",
    hue: "var(--brand-purple)",
    features: [
      { icon: EyeOff, title: "Privacy by design", description: "You choose what you share." },
      { icon: Fingerprint, title: "Passkey wallet", description: "Secured with a passkey, Face ID or Touch ID." },
      { icon: ScanEye, title: "Zero knowledge", description: "Information can be proven valid without revealing the data behind it." },
      { icon: ShieldCheck, title: "Stark cryptography", description: "All transactions are secured onchain by mathematical proofs." },
    ],
  },
  {
    title: "Open protocol",
    hue: "var(--brand-blue)",
    features: [
      { icon: DoorOpen, title: "Permissionless", description: "Open to everyone, people and AI agents alike." },
      { icon: Percent, title: "Zero protocol fees", description: "The smart contracts charge zero fees for interaction." },
      { icon: Lock, title: "Immutable contracts", description: "Once deployed, the rules are fixed." },
      { icon: Code, title: "Open source and auditable", description: "The code is public." },
    ],
  },
];

export const LINK_GROUPS: { title: string; links: { label: string; href: string }[] }[] = [
  {
    title: "Launchpad",
    links: [
      { label: "Data Tokenization", href: "/services/data-tokenization" },
      { label: "IP Ticketing", href: "/services/tickets" },
      { label: "Certificate Emission", href: "/services/certificates" },
      { label: "Open the Launchpad", href: "/launchpad" },
    ],
  },
  {
    title: "Services",
    links: [
      { label: "All services", href: "/services" },
      { label: "IP protection", href: "/services/ip" },
      { label: "AI data licensing", href: "/services/ai-data" },
      { label: "Credentials", href: "/services/tokenize" },
      { label: "Editions and drops", href: "/services/nfteditions" },
      { label: "Clubs", href: "/services/club" },
      { label: "Sponsorship", href: "/services/sponsorship" },
    ],
  },
  {
    title: "Build",
    links: [
      { label: "Developers", href: "/developers" },
      { label: "AI agents", href: "/agents" },
      { label: "Infrastructure", href: "/infrastructure" },
      { label: "API reference", href: `${DOCS_URL}/dev/api` },
      { label: "SDK", href: `${DOCS_URL}/dev/sdk` },
      { label: "Pricing", href: "/pricing" },
    ],
  },
  {
    title: "Learn",
    links: [
      { label: "How it works", href: "/platform" },
      { label: "Examples", href: "/examples" },
      { label: "Look up an asset", href: "/lookup" },
      { label: "Questions", href: "/questions" },
      { label: "Documentation", href: DOCS_URL },
      { label: "Tokenization", href: `${DOCS_URL}/learn/tokenization` },
      { label: "Programmable IP", href: `${DOCS_URL}/learn/programmable-ip` },
      { label: "Protect your IP", href: `${DOCS_URL}/learn/protect-your-ip` },
      { label: "Support", href: `${DOCS_URL}/support` },
    ],
  },
  {
    title: "Medialane",
    links: [
      { label: "Business", href: "/business" },
      { label: "Partners", href: "/partners" },
      { label: "About", href: `${DOCS_URL}/about` },
      { label: "medialane.io", href: CONSUMER_APP_URL },
      { label: "Marketplace", href: `${CONSUMER_APP_URL}/marketplace` },
      { label: "Medialane DAO", href: `${DOCS_URL}/dao` },
      { label: "Account", href: "/account" },
      { label: "Contact", href: "/contact" },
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
