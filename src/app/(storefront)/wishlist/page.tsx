"use client";

import Link from "next/link";
import { useStore } from "@/lib/store";
import { ProductCard } from "@/components/product-card";
import { Heart } from "@/components/icons";

export default function WishlistPage() {
  const { wishlistProducts, hydrated } = useStore();

  if (!hydrated) {
    return <div className="mx-auto max-w-7xl px-4 py-20 text-center text-muted">Loading…</div>;
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="flex items-end justify-between">
        <h1 className="text-2xl font-bold sm:text-3xl">
          Wishlist ({wishlistProducts.length})
        </h1>
        {wishlistProducts.length > 0 && (
          <Link
            href="/collections"
            className="text-sm font-medium text-muted hover:text-ink"
          >
            Manage
          </Link>
        )}
      </div>

      {wishlistProducts.length === 0 ? (
        <div className="mt-16 text-center">
          <div className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-cream">
            <Heart className="h-7 w-7" />
          </div>
          <h2 className="mt-6 text-xl font-semibold">Your wishlist is empty</h2>
          <p className="mt-2 text-sm text-muted">
            Save your favourite pieces to find them later.
          </p>
          <Link
            href="/collections"
            className="mt-6 inline-block rounded-full bg-ink px-6 py-3 text-sm font-semibold text-white"
          >
            Explore products
          </Link>
        </div>
      ) : (
        <div className="mt-8 grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-3 lg:grid-cols-4">
          {wishlistProducts.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      )}
    </div>
  );
}
