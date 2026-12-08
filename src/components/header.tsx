"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useState } from "react";
import { useStore } from "@/lib/store";
import { cn, formatPrice } from "@/lib/utils";
import { Bag, Grid, Heart, Home, Menu, Search, User, X } from "./icons";

const NAV = [
  { label: "New In", href: "/collections?sort=newest" },
  { label: "Men", href: "/collections" },
  { label: "Women", href: "/collections" },
  { label: "Collections", href: "/collections" },
  { label: "Accessories", href: "/collections/accessories" },
  { label: "Sale", href: "/collections?sale=1" },
];

export function Header() {
  const pathname = usePathname();
  const router = useRouter();
  const { cartCount, wishlist, products, hydrated } = useStore();
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [prevPath, setPrevPath] = useState(pathname);

  if (prevPath !== pathname) {
    setPrevPath(pathname);
    setMenuOpen(false);
    setSearchOpen(false);
  }

  const results = query.trim()
    ? products
        .filter((p) =>
          `${p.name} ${p.category} ${p.collection}`
            .toLowerCase()
            .includes(query.trim().toLowerCase()),
        )
        .slice(0, 6)
    : [];

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-line bg-paper/95 backdrop-blur">
        <div className="mx-auto flex h-16 max-w-7xl items-center gap-4 px-4 sm:px-6 lg:px-8">
          <button
            type="button"
            className="lg:hidden"
            aria-label="Open menu"
            onClick={() => setMenuOpen(true)}
          >
            <Menu />
          </button>

          <Link
            href="/"
            className="text-xl font-black tracking-[0.32em] sm:text-2xl"
          >
            DRIFT
          </Link>

          <nav className="ml-6 hidden items-center gap-7 lg:flex">
            {NAV.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                className="text-sm text-ink/80 transition hover:text-ink"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="ml-auto flex items-center gap-1 sm:gap-2">
            <button
              type="button"
              aria-label="Search"
              onClick={() => setSearchOpen(true)}
              className="grid h-9 w-9 place-items-center rounded-full transition hover:bg-cream"
            >
              <Search />
            </button>
            <Link
              href="/profile"
              aria-label="Account"
              className="hidden h-9 w-9 place-items-center rounded-full transition hover:bg-cream sm:grid"
            >
              <User />
            </Link>
            <Link
              href="/wishlist"
              aria-label="Wishlist"
              className="relative grid h-9 w-9 place-items-center rounded-full transition hover:bg-cream"
            >
              <Heart />
              {hydrated && wishlist.length > 0 && (
                <span className="absolute -right-0.5 -top-0.5 grid h-4 min-w-4 place-items-center rounded-full bg-ink px-1 text-[10px] font-semibold text-white">
                  {wishlist.length}
                </span>
              )}
            </Link>
            <Link
              href="/cart"
              aria-label="Bag"
              className="relative grid h-9 w-9 place-items-center rounded-full transition hover:bg-cream"
            >
              <Bag />
              {hydrated && cartCount > 0 && (
                <span className="absolute -right-0.5 -top-0.5 grid h-4 min-w-4 place-items-center rounded-full bg-ink px-1 text-[10px] font-semibold text-white">
                  {cartCount}
                </span>
              )}
            </Link>
          </div>
        </div>
      </header>

      {menuOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div
            className="absolute inset-0 bg-black/40"
            onClick={() => setMenuOpen(false)}
          />
          <div className="absolute inset-y-0 left-0 flex w-72 max-w-[80%] flex-col bg-paper p-5">
            <div className="flex items-center justify-between">
              <span className="text-lg font-black tracking-[0.3em]">DRIFT</span>
              <button
                type="button"
                aria-label="Close menu"
                onClick={() => setMenuOpen(false)}
              >
                <X />
              </button>
            </div>
            <nav className="mt-8 flex flex-col gap-1">
              {NAV.map((item) => (
                <Link
                  key={item.label}
                  href={item.href}
                  className="rounded-lg px-3 py-3 text-base font-medium transition hover:bg-cream"
                >
                  {item.label}
                </Link>
              ))}
            </nav>
            <div className="mt-auto border-t border-line pt-4">
              <Link
                href="/profile"
                className="flex items-center gap-2 rounded-lg px-3 py-2 text-sm"
              >
                <User className="h-4 w-4" /> My Account
              </Link>
              <Link
                href="/admin/login"
                className="flex items-center gap-2 rounded-lg px-3 py-2 text-sm text-muted"
              >
                Admin Portal
              </Link>
            </div>
          </div>
        </div>
      )}

      {searchOpen && (
        <div className="fixed inset-0 z-50">
          <div
            className="absolute inset-0 bg-black/40"
            onClick={() => setSearchOpen(false)}
          />
          <div className="relative mx-auto mt-0 w-full bg-paper p-4 shadow-xl sm:mt-24 sm:max-w-2xl sm:rounded-2xl">
            <div className="flex items-center gap-3 border-b border-line pb-3">
              <Search className="h-5 w-5 text-muted" />
              <input
                autoFocus
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" && results[0]) {
                    router.push(`/products/${results[0].slug}`);
                    setSearchOpen(false);
                  }
                }}
                placeholder="Search products…"
                className="w-full bg-transparent text-base outline-none placeholder:text-muted"
              />
              <button
                type="button"
                aria-label="Close search"
                onClick={() => setSearchOpen(false)}
              >
                <X />
              </button>
            </div>
            {query.trim() && (
              <div className="mt-3 max-h-80 overflow-y-auto">
                {results.length === 0 && (
                  <p className="px-2 py-6 text-center text-sm text-muted">
                    No products found for “{query}”.
                  </p>
                )}
                {results.map((p) => (
                  <Link
                    key={p.id}
                    href={`/products/${p.slug}`}
                    onClick={() => setSearchOpen(false)}
                    className="flex items-center gap-3 rounded-xl px-2 py-2 transition hover:bg-cream"
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={p.images[0]}
                      alt={p.name}
                      className="h-12 w-12 rounded-lg object-cover"
                    />
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-medium">{p.name}</p>
                      <p className="text-xs text-muted">{p.category}</p>
                    </div>
                    <span className="text-sm font-semibold">
                      {formatPrice(p.price)}
                    </span>
                  </Link>
                ))}
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
}

export function MobileTabBar() {
  const pathname = usePathname();
  const { cartCount, hydrated } = useStore();

  const tabs = [
    { label: "Home", href: "/", icon: Home },
    { label: "Shop", href: "/collections", icon: Grid },
    { label: "Wishlist", href: "/wishlist", icon: Heart },
    { label: "Bag", href: "/cart", icon: Bag, badge: hydrated ? cartCount : 0 },
    { label: "Profile", href: "/profile", icon: User },
  ];

  return (
    <nav className="fixed inset-x-0 bottom-0 z-40 border-t border-line bg-paper/95 backdrop-blur lg:hidden">
      <div className="mx-auto grid max-w-md grid-cols-5">
        {tabs.map((tab) => {
          const active =
            tab.href === "/"
              ? pathname === "/"
              : pathname.startsWith(tab.href);
          const Icon = tab.icon;
          return (
            <Link
              key={tab.label}
              href={tab.href}
              className={cn(
                "relative flex flex-col items-center gap-1 py-2.5 text-[10px] font-medium transition",
                active ? "text-ink" : "text-muted",
              )}
            >
              <Icon className="h-5 w-5" />
              {tab.label}
              {tab.badge ? (
                <span className="absolute right-1/2 top-1 translate-x-4 rounded-full bg-ink px-1 text-[9px] font-bold text-white">
                  {tab.badge}
                </span>
              ) : null}
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
