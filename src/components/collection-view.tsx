"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import type { Collection } from "@/lib/types";
import { useStore } from "@/lib/store";
import { cn } from "@/lib/utils";
import { ProductCard } from "@/components/product-card";
import { ChevronRight, Sliders, X } from "@/components/icons";

const PRICE_RANGES = [
  { label: "Under ₹1,500", min: 0, max: 1500 },
  { label: "₹1,500 – ₹2,500", min: 1500, max: 2500 },
  { label: "₹2,500 – ₹3,500", min: 2500, max: 3500 },
  { label: "Over ₹3,500", min: 3500, max: Infinity },
];

const SORTS = [
  { value: "featured", label: "Featured" },
  { value: "newest", label: "Newest" },
  { value: "price-asc", label: "Price: Low to High" },
  { value: "price-desc", label: "Price: High to Low" },
  { value: "rating", label: "Top Rated" },
];

export function CollectionView({
  collection,
  initialSort = "featured",
  saleOnly = false,
  title,
  tagline,
}: {
  collection?: Collection;
  initialSort?: string;
  saleOnly?: boolean;
  title?: string;
  tagline?: string;
}) {
  const { products } = useStore();
  const [sort, setSort] = useState(initialSort);
  const [sizes, setSizes] = useState<string[]>([]);
  const [colors, setColors] = useState<string[]>([]);
  const [ranges, setRanges] = useState<number[]>([]);
  const [onlySale, setOnlySale] = useState(saleOnly);
  const [filtersOpen, setFiltersOpen] = useState(false);

  const scoped = useMemo(
    () =>
      products.filter((p) => (collection ? p.collection === collection.slug : true)),
    [products, collection],
  );

  const allSizes = useMemo(
    () => Array.from(new Set(scoped.flatMap((p) => p.sizes))),
    [scoped],
  );
  const allColors = useMemo(() => {
    const map = new Map<string, string>();
    scoped.forEach((p) => p.colors.forEach((c) => map.set(c.name, c.hex)));
    return Array.from(map, ([name, hex]) => ({ name, hex }));
  }, [scoped]);

  const filtered = useMemo(() => {
    let list = scoped.filter((p) => {
      if (onlySale && !p.compareAtPrice) return false;
      if (sizes.length && !p.sizes.some((s) => sizes.includes(s))) return false;
      if (colors.length && !p.colors.some((c) => colors.includes(c.name)))
        return false;
      if (ranges.length) {
        const inRange = ranges.some((i) => {
          const r = PRICE_RANGES[i];
          return p.price >= r.min && p.price < r.max;
        });
        if (!inRange) return false;
      }
      return true;
    });
    list = [...list].sort((a, b) => {
      switch (sort) {
        case "newest":
          return a.createdAt < b.createdAt ? 1 : -1;
        case "price-asc":
          return a.price - b.price;
        case "price-desc":
          return b.price - a.price;
        case "rating":
          return b.rating - a.rating;
        default:
          return 0;
      }
    });
    return list;
  }, [scoped, onlySale, sizes, colors, ranges, sort]);

  const toggle = (
    value: string | number,
    state: (string | number)[],
    setter: (v: string[]) => void,
  ) => {
    const asStrings = state.map(String);
    const next = asStrings.includes(String(value))
      ? asStrings.filter((v) => v !== String(value))
      : [...asStrings, String(value)];
    setter(next);
  };

  const activeCount = sizes.length + colors.length + ranges.length + (onlySale ? 1 : 0);
  const clearAll = () => {
    setSizes([]);
    setColors([]);
    setRanges([]);
    setOnlySale(false);
  };

  const heading = title ?? collection?.name ?? "All Products";
  const sub = tagline ?? collection?.tagline ?? "The full DRIFT collection.";

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <nav className="flex items-center gap-1 text-xs text-muted">
        <Link href="/" className="hover:text-ink">
          Home
        </Link>
        <ChevronRight className="h-3 w-3" />
        <Link href="/collections" className="hover:text-ink">
          Collections
        </Link>
        {collection && (
          <>
            <ChevronRight className="h-3 w-3" />
            <span className="text-ink">{collection.name}</span>
          </>
        )}
      </nav>

      <div className="mt-6">
        <h1 className="text-3xl font-black uppercase tracking-tight sm:text-4xl">
          {heading}
        </h1>
        <p className="mt-2 max-w-xl text-sm text-muted">{sub}</p>
      </div>

      <div className="mt-6 flex items-center gap-3 border-y border-line py-3">
        <button
          type="button"
          onClick={() => setFiltersOpen((v) => !v)}
          className="flex items-center gap-2 rounded-full border border-line px-4 py-2 text-sm font-medium transition hover:bg-cream"
        >
          <Sliders className="h-4 w-4" />
          Filter
          {activeCount > 0 && (
            <span className="grid h-5 min-w-5 place-items-center rounded-full bg-ink px-1 text-[10px] text-white">
              {activeCount}
            </span>
          )}
        </button>

        <div className="hidden items-center gap-2 text-sm text-muted lg:flex">
          <span>Size</span>
          <span>·</span>
          <span>Color</span>
          <span>·</span>
          <span>Price</span>
        </div>

        <div className="ml-auto flex items-center gap-2">
          <span className="hidden text-sm text-muted sm:inline">Sort by</span>
          <select
            value={sort}
            onChange={(e) => setSort(e.target.value)}
            className="rounded-full border border-line bg-paper px-3 py-2 text-sm outline-none"
          >
            {SORTS.map((s) => (
              <option key={s.value} value={s.value}>
                {s.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      {filtersOpen && (
        <div className="mt-4 grid gap-6 rounded-2xl border border-line bg-cream/50 p-5 sm:grid-cols-3">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-muted">
              Size
            </p>
            <div className="mt-3 flex flex-wrap gap-2">
              {allSizes.map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => toggle(s, sizes, setSizes)}
                  className={cn(
                    "min-w-9 rounded-md border px-2.5 py-1.5 text-xs font-medium transition",
                    sizes.includes(s)
                      ? "border-ink bg-ink text-white"
                      : "border-line bg-paper hover:border-ink",
                  )}
                >
                  {s}
                </button>
              ))}
            </div>
          </div>

          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-muted">
              Color
            </p>
            <div className="mt-3 flex flex-wrap gap-3">
              {allColors.map((c) => (
                <button
                  key={c.name}
                  type="button"
                  title={c.name}
                  onClick={() => toggle(c.name, colors, setColors)}
                  className={cn(
                    "h-7 w-7 rounded-full border-2 transition",
                    colors.includes(c.name)
                      ? "border-ink ring-2 ring-ink/20"
                      : "border-line",
                  )}
                  style={{ backgroundColor: c.hex }}
                />
              ))}
            </div>
          </div>

          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-muted">
              Price
            </p>
            <div className="mt-3 flex flex-col gap-2">
              {PRICE_RANGES.map((r, i) => (
                <label key={r.label} className="flex items-center gap-2 text-sm">
                  <input
                    type="checkbox"
                    checked={ranges.includes(i)}
                    onChange={() => toggle(i, ranges, (v) => setRanges(v.map(Number)))}
                    className="h-4 w-4 accent-ink"
                  />
                  {r.label}
                </label>
              ))}
              <label className="mt-1 flex items-center gap-2 text-sm">
                <input
                  type="checkbox"
                  checked={onlySale}
                  onChange={(e) => setOnlySale(e.target.checked)}
                  className="h-4 w-4 accent-ink"
                />
                On sale only
              </label>
            </div>
          </div>
        </div>
      )}

      {activeCount > 0 && (
        <div className="mt-4 flex flex-wrap items-center gap-2">
          {sizes.map((s) => (
            <FilterChip key={`s-${s}`} label={`Size: ${s}`} onClear={() => toggle(s, sizes, setSizes)} />
          ))}
          {colors.map((c) => (
            <FilterChip key={`c-${c}`} label={`Color: ${c}`} onClear={() => toggle(c, colors, setColors)} />
          ))}
          {ranges.map((i) => (
            <FilterChip
              key={`r-${i}`}
              label={PRICE_RANGES[i].label}
              onClear={() => toggle(i, ranges, (v) => setRanges(v.map(Number)))}
            />
          ))}
          {onlySale && <FilterChip label="On sale" onClear={() => setOnlySale(false)} />}
          <button
            type="button"
            onClick={clearAll}
            className="text-xs font-medium text-muted underline hover:text-ink"
          >
            Clear all
          </button>
        </div>
      )}

      <p className="mt-6 text-xs text-muted">
        {filtered.length} {filtered.length === 1 ? "product" : "products"}
      </p>

      {filtered.length === 0 ? (
        <div className="mt-10 rounded-2xl border border-dashed border-line py-20 text-center">
          <p className="text-sm text-muted">
            No products match your filters.
          </p>
          <button
            type="button"
            onClick={clearAll}
            className="mt-3 text-sm font-semibold underline"
          >
            Clear filters
          </button>
        </div>
      ) : (
        <div className="mt-4 grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-3 lg:grid-cols-4">
          {filtered.map((p, i) => (
            <ProductCard key={p.id} product={p} priority={i < 4} />
          ))}
        </div>
      )}
    </div>
  );
}

function FilterChip({ label, onClear }: { label: string; onClear: () => void }) {
  return (
    <span className="inline-flex items-center gap-1 rounded-full bg-cream px-3 py-1 text-xs font-medium">
      {label}
      <button type="button" onClick={onClear} aria-label={`Remove ${label}`}>
        <X className="h-3 w-3" />
      </button>
    </span>
  );
}
