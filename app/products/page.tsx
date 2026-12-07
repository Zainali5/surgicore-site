import type { Metadata } from "next";
import { Catalog } from "@/components/catalog";

export const metadata: Metadata = {
  title: "All Instruments",
  description: "Browse 37 instrument families across 8 departments: general surgical, dental, orthopedic, gynecological, veterinary, livestock, beauty and barbering. Request a quotation.",
  alternates: { canonical: "/products" },
};

export default function ProductsPage() {
  return <Catalog />;
}
