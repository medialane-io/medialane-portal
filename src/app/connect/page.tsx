"use client";

import { Award, Bot, Code, Fingerprint, Layers, Receipt, ScanFace, Scale, Ticket, Users } from "lucide-react";
import { ConnectAccount, type ValueProp } from "@medialane/ui";
import { appWallet } from "@/lib/wallet/client";

const VALUE_PROPS: ValueProp[] = [
  { label: "Catalog registration", icon: Fingerprint },
  { label: "Licensing", icon: Scale },
  { label: "Limited editions", icon: Layers },
  { label: "Memberships", icon: Users },
  { label: "Event tickets", icon: Ticket },
  { label: "Certificates", icon: Award },
  { label: "API access", icon: Code },
  { label: "AI agents", icon: Bot },
  { label: "Published prices", icon: Receipt },
  { label: "Passkey sign-in", icon: ScanFace },
];

export default function ConnectPage() {
  return <ConnectAccount wallet={appWallet} newAccounts="confirm-email" home="/account" valueProps={VALUE_PROPS} />;
}
