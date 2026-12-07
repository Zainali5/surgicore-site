import type { Metadata } from "next";
import { Catalog } from "@/components/catalog";

export const metadata: Metadata = {
  title: "Products",
  description: "Browse surgical, dental, orthopedic, veterinary, livestock, beauty and barber instruments. Add items to your Quote List and request a quotation.",
  alternates: { canonical: "/products" },
};

export default function ProductsPage() {
  return <Catalog />;
}
