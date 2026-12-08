"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { useStore } from "@/lib/store";
import { cn } from "@/lib/utils";
import {
  Bell,
  Box,
  Chart,
  Dashboard,
  Dots,
  LogOut,
  Menu,
  Package,
  Search,
  Settings,
  Tag,
  Users,
  X,
} from "@/components/icons";

const NAV = [
  { label: "Dashboard", href: "/admin", icon: Dashboard },
  { label: "Orders", href: "/admin/orders", icon: Package },
  { label: "Products", href: "/admin/products", icon: Box },
  { label: "Inventory", href: "#", icon: Chart, soon: true },
  { label: "Collections", href: "#", icon: Tag, soon: true },
  { label: "Discounts", href: "#", icon: Tag, soon: true },
  { label: "Reviews", href: "#", icon: Dots, soon: true },
  { label: "Marketing", href: "#", icon: Chart, soon: true },
  { label: "Analytics", href: "#", icon: Chart, soon: true },
  { label: "Customers", href: "/admin/customers", icon: Users },
  { label: "Settings", href: "#", icon: Settings, soon: true },
];

export default function AdminProtectedLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const router = useRouter();
  const { admin, adminLogout, hydrated, orders } = useStore();
  const [open, setOpen] = useState(false);
  const [prevPath, setPrevPath] = useState(pathname);

  useEffect(() => {
    if (hydrated && !admin) router.replace("/admin/login");
  }, [hydrated, admin, router]);

  if (prevPath !== pathname) {
    setPrevPath(pathname);
    setOpen(false);
  }

  if (!hydrated || !admin) {
    return (
      <div className="grid min-h-screen place-items-center text-sm text-muted">
        Checking session…
      </div>
    );
  }

  const title =
    NAV.find(
      (n) => n.href !== "#" && (pathname === n.href || pathname.startsWith(n.href + "/")),
    )?.label ?? "Dashboard";

  const pending = orders.filter((o) =>
    ["Placed", "Processing", "Packed"].includes(o.status),
  ).length;

  const sidebar = (
    <div className="flex h-full flex-col bg-[#111214] text-white">
      <div className="flex h-16 items-center gap-2 px-6">
        <Link href="/admin" className="text-xl font-black tracking-[0.3em]">
          DRIFT
        </Link>
        <button
          type="button"
          className="ml-auto lg:hidden"
          aria-label="Close sidebar"
          onClick={() => setOpen(false)}
        >
          <X className="text-white/70" />
        </button>
      </div>
      <nav className="flex-1 space-y-1 overflow-y-auto px-3 py-2">
        {NAV.map((item) => {
          const Icon = item.icon;
          const active =
            item.href !== "#" &&
            (pathname === item.href || pathname.startsWith(item.href + "/"));
          if (item.soon) {
            return (
              <span
                key={item.label}
                className="flex cursor-not-allowed items-center gap-3 rounded-lg px-3 py-2.5 text-sm text-white/35"
              >
                <Icon className="h-5 w-5" />
                {item.label}
                <span className="ml-auto text-[10px] uppercase tracking-wide">
                  soon
                </span>
              </span>
            );
          }
          return (
            <Link
              key={item.label}
              href={item.href}
              className={cn(
                "flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm transition",
                active
                  ? "bg-white/10 font-medium text-white"
                  : "text-white/65 hover:bg-white/5 hover:text-white",
              )}
            >
              <Icon className="h-5 w-5" />
              {item.label}
            </Link>
          );
        })}
      </nav>
      <div className="border-t border-white/10 p-3">
        <div className="flex items-center gap-3 rounded-lg px-3 py-2">
          <span className="grid h-9 w-9 place-items-center rounded-full bg-white/15 text-sm font-semibold">
            A
          </span>
          <div className="min-w-0">
            <p className="truncate text-sm font-medium">{admin.name}</p>
            <p className="truncate text-xs text-white/50">{admin.email}</p>
          </div>
        </div>
        <button
          type="button"
          onClick={() => {
            adminLogout();
            router.replace("/admin/login");
          }}
          className="mt-1 flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm text-white/65 transition hover:bg-white/5 hover:text-white"
        >
          <LogOut className="h-5 w-5" /> Logout
        </button>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-[#f7f7f8]">
      <aside className="fixed inset-y-0 left-0 z-40 hidden w-64 lg:block">
        {sidebar}
      </aside>

      {open && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div
            className="absolute inset-0 bg-black/50"
            onClick={() => setOpen(false)}
          />
          <div className="absolute inset-y-0 left-0 w-64">{sidebar}</div>
        </div>
      )}

      <div className="lg:pl-64">
        <header className="sticky top-0 z-30 flex h-16 items-center gap-3 border-b border-line bg-white px-4 sm:px-6">
          <button
            type="button"
            className="lg:hidden"
            aria-label="Open sidebar"
            onClick={() => setOpen(true)}
          >
            <Menu />
          </button>
          <h1 className="text-lg font-semibold">{title}</h1>

          <div className="ml-auto flex items-center gap-2">
            <div className="hidden items-center gap-2 rounded-full border border-line px-3 py-2 sm:flex">
              <Search className="h-4 w-4 text-muted" />
              <input
                placeholder="Search…"
                className="w-40 bg-transparent text-sm outline-none placeholder:text-muted"
              />
            </div>
            <button
              type="button"
              aria-label="Notifications"
              className="relative grid h-9 w-9 place-items-center rounded-full transition hover:bg-cream"
            >
              <Bell />
              {pending > 0 && (
                <span className="absolute right-1 top-1 h-2 w-2 rounded-full bg-rose-500" />
              )}
            </button>
            <Link
              href="/"
              className="hidden rounded-full border border-line px-4 py-2 text-sm font-medium transition hover:bg-cream sm:block"
            >
              View store
            </Link>
          </div>
        </header>

        <main className="p-4 sm:p-6">{children}</main>
      </div>
    </div>
  );
}
