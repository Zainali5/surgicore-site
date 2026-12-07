import type { Metadata } from "next";
import { TERMS } from "@/lib/content";
import { PolicyPage } from "@/components/policy";

export const metadata: Metadata = {
  title: "Terms of use",
  description: "Terms for using the SurgiCore International website, enquiries and quotations.",
  alternates: { canonical: "/terms" },
};

export default function Page() {
  return <PolicyPage title="Terms of use" crumb="Terms" page={TERMS} image="/images/hero-tray.jpg" />;
}
