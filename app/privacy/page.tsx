import type { Metadata } from "next";
import { PRIVACY } from "@/lib/content";
import { PolicyPage } from "@/components/policy";

export const metadata: Metadata = {
  title: "Privacy policy",
  description: "How SurgiCore International uses the information you share when you contact us or request a quotation.",
  alternates: { canonical: "/privacy" },
};

export default function Page() {
  return <PolicyPage title="Privacy policy" crumb="Privacy" page={PRIVACY} image="/images/hero-tray.jpg" />;
}
