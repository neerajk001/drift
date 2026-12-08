"use client";

import Link from "next/link";
import { useStore } from "@/lib/store";
import { collections } from "@/lib/seed";
import { ProductCard, ProductImage } from "@/components/product-card";
import { Hero } from "@/components/home/hero";
import {
  ArrowRight,
  Globe,
  Refresh,
  Shield,
  Star,
  Truck,
} from "@/components/icons";

const perks = [
  { icon: Truck, title: "Worldwide Shipping", sub: "On all orders over ₹2,000" },
  { icon: Shield, title: "Premium Quality", sub: "Heavyweight, durable fabrics" },
  { icon: Refresh, title: "Easy Returns", sub: "7-day return policy" },
  { icon: Globe, title: "Secure Payments", sub: "100% safe & encrypted" },
];

export default function HomePage() {
  const { products } = useStore();
  const newArrivals = [...products]
    .sort((a, b) => (a.createdAt < b.createdAt ? 1 : -1))
    .slice(0, 8);
  const bestSellers = products.filter((p) => p.badge === "Best Seller").slice(0, 4);

  return (
    <>
      <Hero />

      <section className="border-b border-line">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-6 px-4 py-8 sm:px-6 lg:grid-cols-4 lg:px-8">
          {perks.map((p) => (
            <div key={p.title} className="flex items-start gap-3">
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-cream">
                <p.icon className="h-5 w-5" />
              </span>
              <div>
                <p className="text-sm font-semibold">{p.title}</p>
                <p className="text-xs text-muted">{p.sub}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="flex items-end justify-between">
          <h2 className="text-xl font-bold uppercase tracking-wide sm:text-2xl">
            Shop by Category
          </h2>
          <Link
            href="/collections"
            className="flex items-center gap-1 text-sm text-muted transition hover:text-ink"
          >
            View All <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="no-scrollbar mt-6 flex gap-4 overflow-x-auto pb-2 sm:grid sm:grid-cols-3 sm:overflow-visible lg:grid-cols-5">
          {collections.map((c) => (
            <Link
              key={c.slug}
              href={`/collections/${c.slug}`}
              className="group w-40 shrink-0 sm:w-auto"
            >
              <ProductImage
                src={c.image}
                alt={c.name}
                sizes="(max-width: 640px) 40vw, 20vw"
                className="aspect-[3/4] w-full rounded-xl"
              />
              <div className="mt-2 flex items-center justify-between">
                <span className="text-sm font-medium group-hover:underline">
                  {c.name}
                </span>
                <ArrowRight className="h-4 w-4 text-muted transition group-hover:translate-x-0.5 group-hover:text-ink" />
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 pb-14 sm:px-6 lg:px-8">
        <div className="flex items-end justify-between">
          <h2 className="text-xl font-bold uppercase tracking-wide sm:text-2xl">
            New Arrivals
          </h2>
          <Link
            href="/collections?sort=newest"
            className="flex items-center gap-1 text-sm text-muted transition hover:text-ink"
          >
            View All <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
        <div className="mt-6 grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-3 lg:grid-cols-4">
          {newArrivals.map((p, i) => (
            <ProductCard key={p.id} product={p} priority={i < 4} />
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 pb-14 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-2xl bg-ink">
          <div className="grid lg:grid-cols-2">
            <div className="relative min-h-[280px]">
              <ProductImage
                src="https://picsum.photos/seed/drift-essentials/1000/900"
                alt="Essentials"
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="absolute inset-0 h-full w-full"
              />
            </div>
            <div className="flex flex-col justify-center gap-4 p-8 text-white sm:p-12">
              <span className="text-xs font-semibold uppercase tracking-[0.35em] text-white/60">
                The Essentials
              </span>
              <h2 className="text-3xl font-black uppercase leading-tight sm:text-4xl">
                Everyday pieces for everywhere you go
              </h2>
              <p className="max-w-md text-sm text-white/70">
                Built for the daily rotation. Heavyweight cotton, considered
                fits and graphics that stay sharp wash after wash.
              </p>
              <Link
                href="/collections"
                className="mt-2 inline-flex w-fit items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-ink"
              >
                Shop Collection <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {bestSellers.length > 0 && (
        <section className="mx-auto max-w-7xl px-4 pb-14 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <h2 className="text-xl font-bold uppercase tracking-wide sm:text-2xl">
              Best Sellers
            </h2>
            <span className="flex items-center gap-1 rounded-full bg-amber-50 px-3 py-1 text-xs font-semibold text-amber-700">
              <Star className="h-3 w-3" /> Loved by the community
            </span>
          </div>
          <div className="mt-6 grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-3 lg:grid-cols-4">
            {bestSellers.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>
      )}

      <section className="mx-auto max-w-7xl px-4 pb-16 sm:px-6 lg:px-8">
        <div className="grid items-center gap-8 rounded-2xl bg-cream p-8 sm:p-12 lg:grid-cols-2">
          <div>
            <span className="text-xs font-semibold uppercase tracking-[0.35em] text-muted">
              Our Story
            </span>
            <h2 className="mt-3 text-3xl font-black uppercase leading-tight sm:text-4xl">
              More than fashion
            </h2>
            <p className="mt-4 max-w-md text-sm text-ink/70">
              DRIFT started as a small crew making tees for friends. Today
              we&apos;re a community of creatives, dreamers and doers — united by
              the belief that what you wear should say something.
            </p>
            <Link
              href="/collections"
              className="mt-6 inline-flex items-center gap-2 rounded-full bg-ink px-6 py-3 text-sm font-semibold text-white"
            >
              Explore the label <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <ProductImage
              src="https://picsum.photos/seed/drift-story-1/600/800"
              alt="DRIFT community"
              sizes="25vw"
              className="aspect-[3/4] w-full rounded-xl"
            />
            <ProductImage
              src="https://picsum.photos/seed/drift-story-2/600/800"
              alt="DRIFT community"
              sizes="25vw"
              className="mt-8 aspect-[3/4] w-full rounded-xl"
            />
          </div>
        </div>
      </section>
    </>
  );
}
