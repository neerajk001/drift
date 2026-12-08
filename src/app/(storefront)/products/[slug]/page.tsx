import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { ProductView } from "@/components/product-view";
import { products } from "@/lib/seed";

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/products/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const product = products.find((p) => p.slug === slug);
  return {
    title: product ? `${product.name} — DRIFT` : "Product — DRIFT",
    description: product?.description,
  };
}

export default async function ProductPage({
  params,
}: PageProps<"/products/[slug]">) {
  const { slug } = await params;
  if (!products.some((p) => p.slug === slug)) notFound();
  return <ProductView slug={slug} />;
}
