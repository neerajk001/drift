"use client";

import Link from "next/link";
import { useStore } from "@/lib/store";
import { formatPrice } from "@/lib/utils";
import { ProductCard } from "@/components/product-card";
import { Bag, Minus, Plus, Trash } from "@/components/icons";

export default function CartPage() {
  const {
    cartLines,
    updateCartQty,
    removeFromCart,
    cartSubtotal,
    products,
    hydrated,
  } = useStore();

  const suggestions = products
    .filter((p) => !cartLines.some((l) => l.productId === p.id))
    .slice(0, 4);

  if (!hydrated) {
    return <div className="mx-auto max-w-7xl px-4 py-20 text-center text-muted">Loading…</div>;
  }

  if (cartLines.length === 0) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-20 text-center">
        <div className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-cream">
          <Bag className="h-7 w-7" />
        </div>
        <h1 className="mt-6 text-2xl font-bold">Your bag is empty</h1>
        <p className="mt-2 text-sm text-muted">
          Looks like you haven&apos;t added anything yet.
        </p>
        <Link
          href="/collections"
          className="mt-6 inline-block rounded-full bg-ink px-6 py-3 text-sm font-semibold text-white"
        >
          Start shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <h1 className="text-2xl font-bold sm:text-3xl">
        Your Cart ({cartLines.length})
      </h1>

      <div className="mt-8 grid gap-10 lg:grid-cols-[1fr_360px]">
        <div className="divide-y divide-line border-y border-line">
          {cartLines.map((line, index) => (
            <div key={`${line.productId}-${line.size}-${line.color}`} className="flex gap-4 py-5">
              <Link
                href={`/products/${line.product.slug}`}
                className="shrink-0"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={line.product.images[0]}
                  alt={line.product.name}
                  className="h-28 w-24 rounded-xl object-cover"
                />
              </Link>
              <div className="flex flex-1 flex-col">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <Link
                      href={`/products/${line.product.slug}`}
                      className="text-sm font-semibold hover:underline sm:text-base"
                    >
                      {line.product.name}
                    </Link>
                    <p className="mt-1 text-xs text-muted">
                      Size: {line.size} · Color: {line.color}
                    </p>
                  </div>
                  <button
                    type="button"
                    aria-label="Remove item"
                    onClick={() => removeFromCart(index)}
                    className="text-muted transition hover:text-rose-600"
                  >
                    <Trash className="h-4 w-4" />
                  </button>
                </div>
                <div className="mt-auto flex items-end justify-between pt-4">
                  <div className="flex items-center rounded-full border border-line">
                    <button
                      type="button"
                      aria-label="Decrease quantity"
                      onClick={() => updateCartQty(index, line.qty - 1)}
                      className="grid h-8 w-8 place-items-center"
                    >
                      <Minus className="h-3.5 w-3.5" />
                    </button>
                    <span className="w-7 text-center text-sm font-semibold">
                      {line.qty}
                    </span>
                    <button
                      type="button"
                      aria-label="Increase quantity"
                      onClick={() => updateCartQty(index, line.qty + 1)}
                      className="grid h-8 w-8 place-items-center"
                    >
                      <Plus className="h-3.5 w-3.5" />
                    </button>
                  </div>
                  <span className="text-sm font-semibold">
                    {formatPrice(line.lineTotal)}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>

        <aside className="lg:sticky lg:top-24 lg:h-fit">
          <div className="rounded-2xl border border-line p-6">
            <h2 className="text-lg font-semibold">Order Summary</h2>
            <dl className="mt-4 space-y-3 text-sm">
              <div className="flex justify-between">
                <dt className="text-muted">Subtotal</dt>
                <dd className="font-medium">{formatPrice(cartSubtotal)}</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-muted">Shipping</dt>
                <dd className="font-medium text-emerald-600">Free</dd>
              </div>
              <div className="flex justify-between border-t border-line pt-3 text-base">
                <dt className="font-semibold">Total</dt>
                <dd className="font-bold">{formatPrice(cartSubtotal)}</dd>
              </div>
            </dl>
            <Link
              href="/checkout"
              className="mt-6 block rounded-full bg-ink px-6 py-3.5 text-center text-sm font-semibold text-white transition hover:bg-ink-soft"
            >
              Proceed to Checkout
            </Link>
            <Link
              href="/collections"
              className="mt-3 block text-center text-sm text-muted hover:text-ink"
            >
              Continue shopping
            </Link>
          </div>
        </aside>
      </div>

      {suggestions.length > 0 && (
        <section className="mt-16">
          <h2 className="text-xl font-bold uppercase tracking-wide">
            You may also like
          </h2>
          <div className="mt-6 grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-3 lg:grid-cols-4">
            {suggestions.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
