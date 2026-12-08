"use client";

import Link from "next/link";
import { useState } from "react";
import { useStore } from "@/lib/store";
import { cn, formatPrice, statusStyles } from "@/lib/utils";
import {
  Bell,
  Card,
  ChevronRight,
  Heart,
  LogOut,
  MapPin,
  Package,
  Settings,
  Shield,
  User,
} from "@/components/icons";

export default function ProfilePage() {
  const { user, login, logout, orders, wishlist, hydrated } = useStore();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [panel, setPanel] = useState<string | null>(null);

  if (!hydrated) {
    return <div className="mx-auto max-w-5xl px-4 py-20 text-center text-muted">Loading…</div>;
  }

  if (!user) {
    return (
      <div className="mx-auto max-w-md px-4 py-14 sm:px-6">
        <div className="rounded-2xl border border-line p-8">
          <div className="grid h-12 w-12 place-items-center rounded-full bg-cream">
            <User className="h-6 w-6" />
          </div>
          <h1 className="mt-5 text-2xl font-bold">Welcome back</h1>
          <p className="mt-1 text-sm text-muted">
            Log in to view orders, wishlist and more.
          </p>

          <form
            className="mt-6 space-y-4"
            onSubmit={(e) => {
              e.preventDefault();
              if (!email) return;
              login(email);
            }}
          >
            <label className="block">
              <span className="mb-1.5 block text-xs font-medium">Email</span>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@email.com"
                className="w-full rounded-lg border border-line px-3.5 py-2.5 text-sm outline-none focus:border-ink"
              />
            </label>
            <label className="block">
              <span className="mb-1.5 block text-xs font-medium">Password</span>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full rounded-lg border border-line px-3.5 py-2.5 text-sm outline-none focus:border-ink"
              />
            </label>
            <button
              type="submit"
              className="w-full rounded-full bg-ink px-6 py-3 text-sm font-semibold text-white transition hover:bg-ink-soft"
            >
              Login
            </button>
          </form>

          <button
            type="button"
            onClick={() => login("neeraj@drift.com")}
            className="mt-3 w-full rounded-full border border-line px-6 py-3 text-sm font-semibold transition hover:bg-cream"
          >
            Continue with demo account
          </button>

          <p className="mt-5 text-center text-xs text-muted">
            Store admin?{" "}
            <Link href="/admin/login" className="font-semibold text-ink underline">
              Admin Portal
            </Link>
          </p>
        </div>
      </div>
    );
  }

  const myOrders = orders.filter(
    (o) => o.customerEmail.toLowerCase() === user.email.toLowerCase(),
  );
  const totalSpent = myOrders.reduce((s, o) => s + o.total, 0);
  const initials = user.name
    .split(" ")
    .map((n) => n[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();

  const menu = [
    { id: "orders", label: "Orders", icon: Package },
    { id: "addresses", label: "Addresses", icon: MapPin },
    { id: "payments", label: "Payment Methods", icon: Card },
    { id: "wishlist", label: "Wishlist", icon: Heart, href: "/wishlist" },
    { id: "notifications", label: "Notifications", icon: Bell },
    { id: "help", label: "Help & Support", icon: Shield },
    { id: "settings", label: "Settings", icon: Settings },
  ];

  return (
    <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="rounded-2xl border border-line p-6 sm:p-8">
        <div className="flex items-center gap-4">
          <div className="grid h-16 w-16 shrink-0 place-items-center rounded-full bg-ink text-xl font-bold text-white">
            {initials}
          </div>
          <div>
            <h1 className="text-xl font-bold sm:text-2xl">{user.name}</h1>
            <p className="text-sm text-muted">{user.email}</p>
          </div>
          <button
            type="button"
            onClick={logout}
            className="ml-auto hidden items-center gap-2 rounded-full border border-line px-4 py-2 text-sm font-medium transition hover:bg-cream sm:flex"
          >
            <LogOut className="h-4 w-4" /> Logout
          </button>
        </div>

        <div className="mt-6 grid grid-cols-3 gap-4 border-t border-line pt-6">
          <Stat label="Orders" value={String(myOrders.length)} />
          <Stat label="Wishlist" value={String(wishlist.length)} />
          <Stat label="Total spent" value={formatPrice(totalSpent)} />
        </div>
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-[320px_1fr]">
        <div className="rounded-2xl border border-line">
          {menu.map((m) => {
            const Icon = m.icon;
            if (m.href) {
              return (
                <Link
                  key={m.id}
                  href={m.href}
                  className="flex items-center gap-3 border-b border-line px-5 py-3.5 text-sm transition last:border-0 hover:bg-cream"
                >
                  <Icon className="h-5 w-5 text-muted" />
                  {m.label}
                  <ChevronRight className="ml-auto h-4 w-4 text-muted" />
                </Link>
              );
            }
            return (
              <button
                key={m.id}
                type="button"
                onClick={() =>
                  setPanel((p) => (p === m.id ? null : m.id))
                }
                className="flex w-full items-center gap-3 border-b border-line px-5 py-3.5 text-left text-sm transition last:border-0 hover:bg-cream"
              >
                <Icon className="h-5 w-5 text-muted" />
                {m.label}
                <ChevronRight
                  className={cn(
                    "ml-auto h-4 w-4 text-muted transition",
                    panel === m.id && "rotate-90",
                  )}
                />
              </button>
            );
          })}
          <button
            type="button"
            onClick={logout}
            className="flex w-full items-center gap-3 px-5 py-3.5 text-left text-sm text-rose-600 transition hover:bg-rose-50"
          >
            <LogOut className="h-5 w-5" /> Logout
          </button>
        </div>

        <div className="space-y-6">
          {panel === "addresses" && (
            <InfoPanel title="Saved Address">
              <p className="font-medium">{user.name}</p>
              <p className="text-ink/70">{user.address.line1}</p>
              <p className="text-ink/70">
                {user.address.city}, {user.address.state}{" "}
                {user.address.pincode}
              </p>
              <p className="text-ink/70">{user.address.country}</p>
              <p className="text-muted">{user.phone || "No phone on file"}</p>
            </InfoPanel>
          )}
          {panel === "payments" && (
            <InfoPanel title="Payment Methods">
              <div className="flex items-center gap-3 rounded-xl border border-line p-4">
                <Card className="h-5 w-5" />
                <div>
                  <p className="text-sm font-medium">Visa •••• 4242</p>
                  <p className="text-xs text-muted">Expires 08/28</p>
                </div>
              </div>
              <div className="flex items-center gap-3 rounded-xl border border-line p-4">
                <Shield className="h-5 w-5" />
                <div>
                  <p className="text-sm font-medium">UPI</p>
                  <p className="text-xs text-muted">{user.email}</p>
                </div>
              </div>
            </InfoPanel>
          )}
          {panel === "notifications" && (
            <InfoPanel title="Notifications">
              <p className="text-ink/70">
                Order updates and drop alerts will appear here.
              </p>
            </InfoPanel>
          )}
          {panel === "help" && (
            <InfoPanel title="Help & Support">
              <p className="text-ink/70">
                Email support@drift.com or call +91 1800 123 4567 (10am–7pm).
              </p>
            </InfoPanel>
          )}
          {panel === "settings" && (
            <InfoPanel title="Settings">
              <p className="text-ink/70">
                Manage your profile, password and preferences here.
              </p>
            </InfoPanel>
          )}

          <div id="orders">
            <h2 className="text-lg font-semibold">Recent Orders</h2>
            {myOrders.length === 0 ? (
              <div className="mt-4 rounded-2xl border border-dashed border-line py-12 text-center">
                <p className="text-sm text-muted">No orders yet.</p>
                <Link
                  href="/collections"
                  className="mt-3 inline-block text-sm font-semibold underline"
                >
                  Start shopping
                </Link>
              </div>
            ) : (
              <div className="mt-4 space-y-3">
                {myOrders.map((o) => (
                  <Link
                    key={o.id}
                    href={`/orders/${o.id}`}
                    className="flex items-center gap-4 rounded-2xl border border-line p-4 transition hover:bg-cream"
                  >
                    <div className="flex -space-x-3">
                      {o.items.slice(0, 3).map((it) => (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img
                          key={`${o.id}-${it.productId}`}
                          src={it.image}
                          alt={it.name}
                          className="h-12 w-12 rounded-full border-2 border-paper object-cover"
                        />
                      ))}
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="text-sm font-semibold">#{o.id}</p>
                      <p className="truncate text-xs text-muted">
                        {o.items.length} item{o.items.length > 1 ? "s" : ""} ·{" "}
                        {formatPrice(o.total)}
                      </p>
                    </div>
                    <span
                      className={cn(
                        "rounded-full border px-2.5 py-1 text-[11px] font-semibold",
                        statusStyles[o.status],
                      )}
                    >
                      {o.status}
                    </span>
                    <ChevronRight className="h-4 w-4 text-muted" />
                  </Link>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="text-center">
      <p className="text-lg font-bold sm:text-xl">{value}</p>
      <p className="text-xs text-muted">{label}</p>
    </div>
  );
}

function InfoPanel({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div className="space-y-3 rounded-2xl border border-line p-6 text-sm">
      <h2 className="text-sm font-semibold uppercase tracking-wider text-muted">
        {title}
      </h2>
      {children}
    </div>
  );
}
