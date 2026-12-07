import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { DEPARTMENTS, deptBySlug, familiesIn } from "@/lib/data";
import { Catalog } from "@/components/catalog";

export function generateStaticParams() {
  return DEPARTMENTS.map((d) => ({ dept: d.slug }));
}

export async function generateMetadata({ params }: PageProps<"/products/[dept]">): Promise<Metadata> {
  const d = deptBySlug((await params).dept);
  if (!d) return {};
  return {
    title: d.name.charAt(0).toUpperCase() + d.name.slice(1),
    description: `${d.blurb} ${familiesIn(d.code).length} instrument families from SurgiCore International. Request a quotation.`,
    alternates: { canonical: `/products/${d.slug}` },
    openGraph: { images: [d.image] },
  };
}

export default async function DeptPage({ params }: PageProps<"/products/[dept]">) {
  const d = deptBySlug((await params).dept);
  if (!d) notFound();
  return <Catalog dept={d} />;
}
