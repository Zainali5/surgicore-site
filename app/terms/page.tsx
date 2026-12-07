import type { Metadata } from "next";
import { PageHero, Ph } from "@/components/site";

export const metadata: Metadata = { title: "Terms", alternates: { canonical: "/terms" } };

export default function TermsPage() {
  return (
    <>
      <PageHero crumbs={[["Home", "/"], ["Terms"]]} title="Terms of business" />
      <section><div className="wrap legal">
        <p><Ph>Template text. Have this reviewed before the site goes live.</Ph></p>
        <h2>Quotations</h2>
        <p>Prices, lead times and shipping costs are confirmed in a written quotation. Sending an enquiry does not create an order or any obligation to buy.</p>
        <h2>Orders and payment</h2>
        <p>An order is confirmed when you accept a quotation and payment is made as agreed in that quotation. <Ph>Add payment terms.</Ph></p>
        <h2>Product information</h2>
        <p>Product photos on this website may show a typical instrument of the same pattern. Final specifications are those confirmed in your quotation.</p>
        <h2>Returns</h2>
        <p>Items with manufacturing defects are replaced free of charge. <Ph>Add the return period and process.</Ph></p>
      </div></section>
    </>
  );
}
