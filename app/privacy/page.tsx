import type { Metadata } from "next";
import { PageHero, Ph } from "@/components/site";

export const metadata: Metadata = { title: "Privacy Policy", alternates: { canonical: "/privacy" } };

export default function PrivacyPage() {
  return (
    <>
      <PageHero crumbs={[["Home", "/"], ["Privacy"]]} title="Privacy policy" />
      <section><div className="wrap legal">
        <p><Ph>Template text. Have this reviewed before the site goes live.</Ph></p>
        <h2>What we collect</h2>
        <p>When you send a quotation request we receive the details you enter: your name, company, email, phone number, country and requirements, plus the items in your Quote List.</p>
        <h2>How we use it</h2>
        <p>Only to reply to your enquiry, prepare a quotation and process any order you place. We do not sell your details or use them for unrelated marketing.</p>
        <h2>Your Quote List</h2>
        <p>Your Quote List is stored in your own browser until you send it. We cannot see it until you submit a request.</p>
        <h2>Contact</h2>
        <p>To see, correct or delete the information we hold about you, contact <Ph>sales@yourdomain.com</Ph>.</p>
      </div></section>
    </>
  );
}
