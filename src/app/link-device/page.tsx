import type { Metadata } from "next";
import { Suspense } from "react";
import { canonical } from "@/lib/seo";
import { LinkDeviceContent } from "./link-device-content";

export const metadata: Metadata = {
  title: "Add this device",
  description: "Approval of this device from one already in use, so it can sign for the account.",
  alternates: canonical("/link-device"),
  robots: { index: false, follow: false },
};

export default function LinkDevicePage() {
  return (
    <Suspense fallback={null}>
      <LinkDeviceContent />
    </Suspense>
  );
}
