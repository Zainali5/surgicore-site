import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CATEGORIES, getCategory } from "@/lib/data";
import { Catalog } from "@/components/catalog";

export function generateStaticParams() {
  return CATEGORIES.map((c) => ({ category: c.slug }));
}

export async function generateMetadata({ params }: PageProps<"/products/[category]">): Promise<Metadata> {
  const c = getCategory((await params).category);
  if (!c) return {};
  return { title: c.name, description: `${c.blurb} Request a quotation from SurgiCore International.`, alternates: { canonical: `/products/${c.slug}` } };
}

export default async function CategoryPage({ params }: PageProps<"/products/[category]">) {
  const c = getCategory((await params).category);
  if (!c) notFound();
  return <Catalog category={c} />;
}
