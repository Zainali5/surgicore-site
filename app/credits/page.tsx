import type { Metadata } from "next";
import { CREDITS } from "@/lib/images";
import { PageHero } from "@/components/site";

export const metadata: Metadata = { title: "Photo credits", alternates: { canonical: "/credits" } };

export default function CreditsPage() {
  return (
    <>
      <PageHero crumbs={[["Home", "/"], ["Photo credits"]]} title="Photo credits">
        Example photos on this site come from Wikimedia Commons under the licences below.
      </PageHero>
      <section><div className="wrap">
        <table className="spec-table credits-table">
          <thead><tr><th>Used for</th><th>Photo</th><th>Author</th><th>Licence</th></tr></thead>
          <tbody>
            {CREDITS.map((c) => (
              <tr key={c.file}>
                <td>{c.usedFor}</td>
                <td><a href={c.page} target="_blank" rel="noopener">{c.title}</a></td>
                <td>{c.artist || "Unknown"}</td>
                <td>{c.license}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div></section>
    </>
  );
}
