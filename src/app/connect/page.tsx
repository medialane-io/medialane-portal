"use client";

import {
  ScanFace, Ticket, Users, Layers, Coins, ShieldCheck, Scale,
  Receipt, Bot, Gauge, Fingerprint, Globe,
} from "lucide-react";
import { ConnectAccount, type ValueProp } from "@medialane/ui";
import { appWallet } from "@/lib/wallet/client";

const VALUE_PROPS: ValueProp[] = [
  { label: "Tickets", icon: Ticket },
  { label: "Memberships", icon: Users },
  { label: "Editions", icon: Layers },
  { label: "Coins", icon: Coins },
  { label: "Programmable IP", icon: Fingerprint },
  { label: "Licensing", icon: Scale },
  { label: "Worldwide protection", icon: ShieldCheck },
  { label: "Sign in with a glance", icon: ScanFace },
  { label: "Pay per call", icon: Receipt },
  { label: "Priced up front", icon: Gauge },
  { label: "Built for agents", icon: Bot },
  { label: "Open to anyone", icon: Globe },
];

export default function ConnectPage() {
  return <ConnectAccount wallet={appWallet} newAccounts="confirm-email" home="/account" valueProps={VALUE_PROPS} />;
}
