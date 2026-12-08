import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { CollectionView } from "@/components/collection-view";
import { collections } from "@/lib/seed";

export function generateStaticParams() {
  return collections.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/collections/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const collection = collections.find((c) => c.slug === slug);
  return {
    title: collection ? `${collection.name} — DRIFT` : "Collection — DRIFT",
  };
}

export default async function CollectionPage({
  params,
}: PageProps<"/collections/[slug]">) {
  const { slug } = await params;
  const collection = collections.find((c) => c.slug === slug);
  if (!collection) notFound();
  return <CollectionView collection={collection} />;
}
