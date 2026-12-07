import type { Metadata } from "next";
import { DELIVERY } from "@/lib/content";
import { PolicyPage } from "@/components/policy";

export const metadata: Metadata = {
  title: "Delivery information",
  description: "How SurgiCore International arranges delivery: options, lead times, shipping costs and international shipments.",
  alternates: { canonical: "/delivery" },
};

export default function Page() {
  return <PolicyPage title="Delivery information" crumb="Delivery" page={DELIVERY} image="/images/world-map.jpg" />;
}
