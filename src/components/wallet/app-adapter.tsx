"use client";

import { MedialaneAppProvider } from "@medialane/ui";
import { useAppAdapter } from "@/lib/use-app-adapter";

/** The wallet and API client for @medialane/ui components. Only the app pages and the wallet layer load it, so public pages stay light. */
export function AppAdapter({ children }: { children: React.ReactNode }) {
  return <MedialaneAppProvider value={useAppAdapter()}>{children}</MedialaneAppProvider>;
}

export default function AppAdapterLayout({ children }: { children: React.ReactNode }) {
  return <AppAdapter>{children}</AppAdapter>;
}
