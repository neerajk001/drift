"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useMemo, useState } from "react";
import { useStore } from "@/lib/store";
import type { Product } from "@/lib/types";
import { cn, discountPercent, formatPrice } from "@/lib/utils";
import { ProductCard, ProductImage } from "@/components/product-card";
import {
  Check,
  ChevronRight,
  Heart,
  HeartFilled,
  Minus,
  Plus,
  Refresh,
  Shield,
  Star,
  Truck,
} from "@/components/icons";

const TABS = ["Details", "Size & Fit", "Shipping", "Reviews"] as const;
type Tab = (typeof TABS)[number];

const reviews = [
  { name: "Aarav", rating: 5, text: "Fabric is heavy and the fit is perfect. Runs true to size.", date: "2 weeks ago" },
  { name: "Ishaan", rating: 5, text: "Print quality is unreal. Washed it 5 times, still crisp.", date: "1 month ago" },
  { name: "Meera", rating: 4, text: "Love the oversized fit. Slightly long sleeves for me.", date: "1 month ago" },
];

export function ProductView({ slug }: { slug: string }) {
  const router = useRouter();
  const {
    products,
    addToCart,
    toggleWishlist,
    isWishlisted,
  } = useStore();

  const product = products.find((p) => p.slug === slug);

  const [activeImage, setActiveImage] = useState(0);
  const [size, setSize] = useState<string | null>(null);
  const [color, setColor] = useState<string | null>(null);
  const [qty, setQty] = useState(1);
  const [tab, setTab] = useState<Tab>("Details");
  const [added, setAdded] = useState(false);

  const related = useMemo(() => {
    if (!product) return [];
    return products
      .filter((p) => p.collection === product.collection && p.id !== product.id)
      .slice(0, 4);
  }, [products, product]);

  if (!product) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-24 text-center">
        <h1 className="text-2xl font-bold">Product not found</h1>
        <p className="mt-2 text-sm text-muted">
          This item may have been removed from the catalogue.
        </p>
        <Link
          href="/collections"
          className="mt-6 inline-block rounded-full bg-ink px-6 py-3 text-sm font-semibold text-white"
        >
          Back to shop
        </Link>
      </div>
    );
  }

  const wished = isWishlisted(product.id);
  const discount = discountPercent(product.price, product.compareAtPrice);
  const outOfStock = product.status === "out_of_stock" || product.stock === 0;
  const selectedSize = size ?? product.sizes[Math.min(1, product.sizes.length - 1)];
  const selectedColor = color ?? product.colors[0].name;

  const handleAdd = () => {
    if (outOfStock) return;
    addToCart(product.id, selectedSize, selectedColor, qty);
    setAdded(true);
    setTimeout(() => setAdded(false), 1800);
  };

  const handleBuyNow = () => {
    if (outOfStock) return;
    addToCart(product.id, selectedSize, selectedColor, qty);
    router.push("/checkout");
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <nav className="flex items-center gap-1 text-xs text-muted">
        <Link href="/" className="hover:text-ink">
          Home
        </Link>
        <ChevronRight className="h-3 w-3" />
        <Link href={`/collections/${product.collection}`} className="hover:text-ink">
          {product.category}
        </Link>
        <ChevronRight className="h-3 w-3" />
        <span className="text-ink">{product.name}</span>
      </nav>

      <div className="mt-6 grid gap-8 lg:grid-cols-2 lg:gap-12">
        <div className="flex flex-col-reverse gap-4 sm:flex-row">
          <div className="no-scrollbar flex gap-3 overflow-x-auto sm:flex-col">
            {product.images.map((src, i) => (
              <button
                key={src + i}
                type="button"
                onClick={() => setActiveImage(i)}
                className={cn(
                  "shrink-0 overflow-hidden rounded-lg border-2 transition",
                  activeImage === i ? "border-ink" : "border-transparent",
                )}
              >
                <ProductImage
                  src={src}
                  alt={`${product.name} ${i + 1}`}
                  sizes="80px"
                  className="h-20 w-16"
                />
              </button>
            ))}
          </div>
          <div className="flex-1">
            <ProductImage
              src={product.images[activeImage]}
              alt={product.name}
              priority
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="aspect-[4/5] w-full rounded-2xl"
            />
          </div>
        </div>

        <div className="lg:py-2">
          <div className="flex items-start justify-between gap-4">
            <div>
              <h1 className="text-2xl font-bold sm:text-3xl">{product.name}</h1>
              <div className="mt-2 flex items-center gap-2 text-sm">
                <span className="flex items-center gap-0.5">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star
                      key={i}
                      className={cn(
                        "h-3.5 w-3.5",
                        i < Math.round(product.rating)
                          ? "text-amber-500"
                          : "text-line",
                      )}
                    />
                  ))}
                </span>
                <span className="text-muted">
                  {product.rating} · {product.reviews} reviews
                </span>
              </div>
            </div>
            <button
              type="button"
              aria-label="Add to wishlist"
              onClick={() => toggleWishlist(product.id)}
              className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-line transition hover:bg-cream"
            >
              {wished ? (
                <HeartFilled className="h-5 w-5 text-rose-500" />
              ) : (
                <Heart className="h-5 w-5" />
              )}
            </button>
          </div>

          <div className="mt-4 flex items-center gap-3">
            <span className="text-2xl font-bold">{formatPrice(product.price)}</span>
            {product.compareAtPrice && (
              <>
                <span className="text-base text-muted line-through">
                  {formatPrice(product.compareAtPrice)}
                </span>
                <span className="rounded-full bg-rose-50 px-2.5 py-1 text-xs font-semibold text-rose-600">
                  {discount}% off
                </span>
              </>
            )}
          </div>

          <p className="mt-4 text-sm text-ink/70">{product.description}</p>

          <div className="mt-6">
            <p className="text-sm font-semibold">
              Color: <span className="font-normal text-muted">{selectedColor}</span>
            </p>
            <div className="mt-2 flex gap-3">
              {product.colors.map((c) => (
                <button
                  key={c.name}
                  type="button"
                  title={c.name}
                  onClick={() => setColor(c.name)}
                  className={cn(
                    "h-8 w-8 rounded-full border-2 transition",
                    selectedColor === c.name
                      ? "border-ink ring-2 ring-ink/20"
                      : "border-line",
                  )}
                  style={{ backgroundColor: c.hex }}
                />
              ))}
            </div>
          </div>

          <div className="mt-6">
            <div className="flex items-center justify-between">
              <p className="text-sm font-semibold">
                Size: <span className="font-normal text-muted">{selectedSize}</span>
              </p>
              <button type="button" className="text-xs text-muted underline">
                Size guide
              </button>
            </div>
            <div className="mt-2 flex flex-wrap gap-2">
              {product.sizes.map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => setSize(s)}
                  className={cn(
                    "min-w-11 rounded-md border px-3 py-2 text-sm font-medium transition",
                    selectedSize === s
                      ? "border-ink bg-ink text-white"
                      : "border-line hover:border-ink",
                  )}
                >
                  {s}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-6 flex items-center gap-4">
            <div className="flex items-center rounded-full border border-line">
              <button
                type="button"
                aria-label="Decrease quantity"
                onClick={() => setQty((q) => Math.max(1, q - 1))}
                className="grid h-10 w-10 place-items-center"
              >
                <Minus className="h-4 w-4" />
              </button>
              <span className="w-8 text-center text-sm font-semibold">{qty}</span>
              <button
                type="button"
                aria-label="Increase quantity"
                onClick={() => setQty((q) => q + 1)}
                className="grid h-10 w-10 place-items-center"
              >
                <Plus className="h-4 w-4" />
              </button>
            </div>
            <span
              className={cn(
                "text-xs font-medium",
                outOfStock ? "text-rose-600" : "text-emerald-600",
              )}
            >
              {outOfStock ? "Out of stock" : `${product.stock} in stock`}
            </span>
          </div>

          <div className="mt-6 flex flex-col gap-3">
            <button
              type="button"
              onClick={handleAdd}
              disabled={outOfStock}
              className={cn(
                "flex items-center justify-center gap-2 rounded-full px-6 py-3.5 text-sm font-semibold transition",
                outOfStock
                  ? "cursor-not-allowed bg-line text-muted"
                  : "bg-ink text-white hover:bg-ink-soft",
              )}
            >
              {added ? (
                <>
                  <Check className="h-4 w-4" /> Added to bag
                </>
              ) : (
                "Add to Cart"
              )}
            </button>
            <button
              type="button"
              onClick={handleBuyNow}
              disabled={outOfStock}
              className={cn(
                "rounded-full border px-6 py-3.5 text-sm font-semibold transition",
                outOfStock
                  ? "cursor-not-allowed border-line text-muted"
                  : "border-ink hover:bg-cream",
              )}
            >
              Buy Now
            </button>
          </div>

          <div className="mt-6 grid grid-cols-3 gap-3 border-t border-line pt-6">
            {[
              { icon: Truck, label: "Free shipping", sub: "On orders ₹2,000+" },
              { icon: Refresh, label: "7-day returns", sub: "Easy & free" },
              { icon: Shield, label: "Secure payment", sub: "100% protected" },
            ].map((b) => (
              <div key={b.label} className="flex flex-col items-center text-center">
                <b.icon className="h-5 w-5" />
                <p className="mt-2 text-xs font-semibold">{b.label}</p>
                <p className="text-[10px] text-muted">{b.sub}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="mt-14 border-t border-line pt-6">
        <div className="no-scrollbar flex gap-6 overflow-x-auto">
          {TABS.map((t) => (
            <button
              key={t}
              type="button"
              onClick={() => setTab(t)}
              className={cn(
                "relative shrink-0 pb-3 text-sm font-medium transition",
                tab === t ? "text-ink" : "text-muted hover:text-ink",
              )}
            >
              {t}
              {t === "Reviews" && ` (${product.reviews})`}
              {tab === t && (
                <span className="absolute inset-x-0 bottom-0 h-0.5 bg-ink" />
              )}
            </button>
          ))}
        </div>

        <div className="py-6">
          {tab === "Details" && (
            <ul className="grid gap-2 sm:grid-cols-2">
              {product.details.map((d) => (
                <li key={d} className="flex items-start gap-2 text-sm text-ink/75">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                  {d}
                </li>
              ))}
            </ul>
          )}
          {tab === "Size & Fit" && (
            <div className="max-w-xl space-y-3 text-sm text-ink/75">
              <p>
                This piece runs with an oversized fit. If you prefer a closer
                fit, size down one.
              </p>
              <ul className="list-disc space-y-1 pl-5">
                <li>Model is 6&apos;1&quot; and wears size L.</li>
                <li>Relaxed shoulders and a boxy body.</li>
                <li>Fabric has minimal stretch; it will soften with wear.</li>
              </ul>
            </div>
          )}
          {tab === "Shipping" && (
            <div className="max-w-xl space-y-3 text-sm text-ink/75">
              <p>
                Free standard shipping on all orders over ₹2,000. Dispatched
                within 24 hours on business days.
              </p>
              <p>
                Delivery in 3–6 business days across India. International
                shipping available at checkout.
              </p>
              <p>Easy 7-day returns on unworn items with tags attached.</p>
            </div>
          )}
          {tab === "Reviews" && (
            <div className="space-y-4">
              {reviews.map((r) => (
                <div key={r.name} className="rounded-xl border border-line p-4">
                  <div className="flex items-center justify-between">
                    <p className="text-sm font-semibold">{r.name}</p>
                    <span className="text-xs text-muted">{r.date}</span>
                  </div>
                  <div className="mt-1 flex gap-0.5">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star
                        key={i}
                        className={cn(
                          "h-3.5 w-3.5",
                          i < r.rating ? "text-amber-500" : "text-line",
                        )}
                      />
                    ))}
                  </div>
                  <p className="mt-2 text-sm text-ink/75">{r.text}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {related.length > 0 && (
        <section className="mt-10">
          <h2 className="text-xl font-bold uppercase tracking-wide">
            You may also like
          </h2>
          <div className="mt-6 grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-3 lg:grid-cols-4">
            {related.map((p: Product) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
