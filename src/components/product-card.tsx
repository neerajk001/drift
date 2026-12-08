"use client";

import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import type { Product } from "@/lib/types";
import { useStore } from "@/lib/store";
import { cn, formatPrice, discountPercent } from "@/lib/utils";
import { Heart, HeartFilled, Star } from "./icons";

export function ProductImage({
  src,
  alt,
  className,
  sizes = "(max-width: 768px) 50vw, 25vw",
  priority,
}: {
  src: string;
  alt: string;
  className?: string;
  sizes?: string;
  priority?: boolean;
}) {
  const [failed, setFailed] = useState(false);
  return (
    <div
      className={cn(
        "relative overflow-hidden bg-gradient-to-br from-[#d9d4cb] via-[#b9b2a6] to-[#8f887c]",
        className,
      )}
    >
      {!failed && (
        <Image
          src={src}
          alt={alt}
          fill
          sizes={sizes}
          priority={priority}
          onError={() => setFailed(true)}
          className="object-cover"
        />
      )}
      {failed && (
        <div className="absolute inset-0 grid place-items-center">
          <span className="text-2xl font-black tracking-[0.3em] text-white/70">
            DRIFT
          </span>
        </div>
      )}
    </div>
  );
}

export function ProductCard({
  product,
  priority,
  className,
}: {
  product: Product;
  priority?: boolean;
  className?: string;
}) {
  const { toggleWishlist, isWishlisted } = useStore();
  const wished = isWishlisted(product.id);
  const discount = discountPercent(product.price, product.compareAtPrice);

  return (
    <div className={cn("group relative flex flex-col", className)}>
      <Link href={`/products/${product.slug}`} className="block">
        <ProductImage
          src={product.images[0]}
          alt={product.name}
          priority={priority}
          sizes="(max-width: 768px) 50vw, 25vw"
          className="aspect-[4/5] w-full rounded-xl"
        />
      </Link>

      {product.badge && (
        <span className="absolute left-3 top-3 rounded-full bg-ink px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-white">
          {product.badge}
        </span>
      )}
      {discount > 0 && !product.badge && (
        <span className="absolute left-3 top-3 rounded-full bg-rose-600 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-white">
          -{discount}%
        </span>
      )}

      <button
        type="button"
        aria-label={wished ? "Remove from wishlist" : "Add to wishlist"}
        onClick={() => toggleWishlist(product.id)}
        className="absolute right-3 top-3 grid h-8 w-8 place-items-center rounded-full bg-white/90 text-ink shadow-sm backdrop-blur transition hover:scale-105"
      >
        {wished ? (
          <HeartFilled className="h-4 w-4 text-rose-500" />
        ) : (
          <Heart className="h-4 w-4" />
        )}
      </button>

      <div className="mt-3 flex flex-1 flex-col">
        <div className="flex items-start justify-between gap-2">
          <Link
            href={`/products/${product.slug}`}
            className="text-sm font-medium leading-snug hover:underline"
          >
            {product.name}
          </Link>
          <span className="flex shrink-0 items-center gap-1 text-xs text-muted">
            <Star className="h-3 w-3 text-amber-500" />
            {product.rating}
          </span>
        </div>
        <div className="mt-1 flex items-center gap-2">
          <span className="text-sm font-semibold">{formatPrice(product.price)}</span>
          {product.compareAtPrice && (
            <span className="text-xs text-muted line-through">
              {formatPrice(product.compareAtPrice)}
            </span>
          )}
        </div>
        <div className="mt-2 flex items-center gap-1.5">
          {product.colors.slice(0, 3).map((c) => (
            <span
              key={c.name}
              title={c.name}
              className="h-3.5 w-3.5 rounded-full border border-line"
              style={{ backgroundColor: c.hex }}
            />
          ))}
          {product.colors.length > 3 && (
            <span className="text-[10px] text-muted">
              +{product.colors.length - 3}
            </span>
          )}
          {product.status === "out_of_stock" && (
            <span className="ml-auto text-[10px] font-semibold uppercase tracking-wide text-rose-600">
              Out of stock
            </span>
          )}
        </div>
      </div>
    </div>
  );
}
