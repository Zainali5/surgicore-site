import type { Metadata } from "next";
import { RETURNS } from "@/lib/content";
import { PolicyPage } from "@/components/policy";

export const metadata: Metadata = {
  title: "Returns and support",
  description: "How to report a problem with an order and how returns are handled at SurgiCore International.",
  alternates: { canonical: "/returns" },
};

export default function Page() {
  return <PolicyPage title="Returns and support" crumb="Returns" page={RETURNS} image="/images/departments/general-surgical.jpg" />;
}
