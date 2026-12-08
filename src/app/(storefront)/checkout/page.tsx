"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useStore } from "@/lib/store";
import { cn, formatPrice } from "@/lib/utils";
import { Card, Check, Shield } from "@/components/icons";

const PAYMENTS = [
  { id: "UPI", label: "UPI", sub: "Google Pay, PhonePe, Paytm" },
  { id: "Card", label: "Credit / Debit Card", sub: "Visa, Mastercard, RuPay" },
  { id: "COD", label: "Cash on Delivery", sub: "Pay when it arrives" },
];

export default function CheckoutPage() {
  const router = useRouter();
  const { cartLines, cartSubtotal, user, placeOrder, hydrated } = useStore();

  const [form, setForm] = useState({
    email: user?.email ?? "",
    name: user?.name ?? "",
    phone: user?.phone ?? "",
    line1: user?.address.line1 ?? "",
    city: user?.address.city ?? "",
    state: user?.address.state ?? "",
    pincode: user?.address.pincode ?? "",
    country: user?.address.country ?? "India",
  });
  const [payment, setPayment] = useState("UPI");
  const [error, setError] = useState("");

  const set = (key: keyof typeof form, value: string) =>
    setForm((f) => ({ ...f, [key]: value }));

  if (!hydrated) {
    return <div className="mx-auto max-w-7xl px-4 py-20 text-center text-muted">Loading…</div>;
  }

  if (cartLines.length === 0) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-20 text-center">
        <h1 className="text-2xl font-bold">Nothing to check out</h1>
        <p className="mt-2 text-sm text-muted">Add items to your bag first.</p>
        <Link
          href="/collections"
          className="mt-6 inline-block rounded-full bg-ink px-6 py-3 text-sm font-semibold text-white"
        >
          Shop now
        </Link>
      </div>
    );
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.email || !form.name || !form.line1 || !form.city || !form.pincode) {
      setError("Please fill in all required fields.");
      return;
    }
    const order = placeOrder(
      {
        line1: form.line1,
        city: form.city,
        state: form.state,
        pincode: form.pincode,
        country: form.country,
      },
      payment,
    );
    router.push(`/orders/${order.id}?new=1`);
  };

  const input =
    "w-full rounded-lg border border-line bg-paper px-3.5 py-2.5 text-sm outline-none transition focus:border-ink";

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <h1 className="text-2xl font-bold sm:text-3xl">Checkout</h1>

      <form onSubmit={handleSubmit} className="mt-8 grid gap-10 lg:grid-cols-[1fr_380px]">
        <div className="space-y-8">
          <section>
            <h2 className="text-sm font-semibold uppercase tracking-wider text-muted">
              1. Contact
            </h2>
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              <label className="sm:col-span-2">
                <span className="mb-1.5 block text-xs font-medium">Email *</span>
                <input
                  type="email"
                  className={input}
                  value={form.email}
                  onChange={(e) => set("email", e.target.value)}
                  placeholder="you@email.com"
                />
              </label>
              <label>
                <span className="mb-1.5 block text-xs font-medium">Full name *</span>
                <input
                  className={input}
                  value={form.name}
                  onChange={(e) => set("name", e.target.value)}
                  placeholder="Neeraj Kushwaha"
                />
              </label>
              <label>
                <span className="mb-1.5 block text-xs font-medium">Phone</span>
                <input
                  className={input}
                  value={form.phone}
                  onChange={(e) => set("phone", e.target.value)}
                  placeholder="+91 98765 43210"
                />
              </label>
            </div>
          </section>

          <section>
            <h2 className="text-sm font-semibold uppercase tracking-wider text-muted">
              2. Shipping address
            </h2>
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              <label className="sm:col-span-2">
                <span className="mb-1.5 block text-xs font-medium">
                  Address line *
                </span>
                <input
                  className={input}
                  value={form.line1}
                  onChange={(e) => set("line1", e.target.value)}
                  placeholder="Flat, building, street"
                />
              </label>
              <label>
                <span className="mb-1.5 block text-xs font-medium">City *</span>
                <input
                  className={input}
                  value={form.city}
                  onChange={(e) => set("city", e.target.value)}
                  placeholder="Mumbai"
                />
              </label>
              <label>
                <span className="mb-1.5 block text-xs font-medium">State</span>
                <input
                  className={input}
                  value={form.state}
                  onChange={(e) => set("state", e.target.value)}
                  placeholder="Maharashtra"
                />
              </label>
              <label>
                <span className="mb-1.5 block text-xs font-medium">Pincode *</span>
                <input
                  className={input}
                  value={form.pincode}
                  onChange={(e) => set("pincode", e.target.value)}
                  placeholder="400058"
                />
              </label>
              <label>
                <span className="mb-1.5 block text-xs font-medium">Country</span>
                <input
                  className={input}
                  value={form.country}
                  onChange={(e) => set("country", e.target.value)}
                />
              </label>
            </div>
          </section>

          <section>
            <h2 className="text-sm font-semibold uppercase tracking-wider text-muted">
              3. Payment
            </h2>
            <div className="mt-4 space-y-3">
              {PAYMENTS.map((p) => (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => setPayment(p.id)}
                  className={cn(
                    "flex w-full items-center gap-3 rounded-xl border p-4 text-left transition",
                    payment === p.id ? "border-ink bg-cream/60" : "border-line hover:border-ink/40",
                  )}
                >
                  <span
                    className={cn(
                      "grid h-5 w-5 place-items-center rounded-full border",
                      payment === p.id ? "border-ink bg-ink text-white" : "border-line",
                    )}
                  >
                    {payment === p.id && <Check className="h-3 w-3" />}
                  </span>
                  <Card className="h-5 w-5 text-muted" />
                  <span>
                    <span className="block text-sm font-medium">{p.label}</span>
                    <span className="block text-xs text-muted">{p.sub}</span>
                  </span>
                </button>
              ))}
            </div>
          </section>

          {error && (
            <p className="rounded-lg bg-rose-50 px-4 py-3 text-sm text-rose-600">
              {error}
            </p>
          )}
        </div>

        <aside className="lg:sticky lg:top-24 lg:h-fit">
          <div className="rounded-2xl border border-line p-6">
            <h2 className="text-lg font-semibold">Order Summary</h2>
            <div className="mt-4 max-h-64 space-y-4 overflow-y-auto">
              {cartLines.map((l) => (
                <div
                  key={`${l.productId}-${l.size}-${l.color}`}
                  className="flex gap-3"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={l.product.images[0]}
                    alt={l.product.name}
                    className="h-16 w-14 rounded-lg object-cover"
                  />
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-medium">{l.product.name}</p>
                    <p className="text-xs text-muted">
                      {l.size} · {l.color} · Qty {l.qty}
                    </p>
                  </div>
                  <span className="text-sm font-semibold">
                    {formatPrice(l.lineTotal)}
                  </span>
                </div>
              ))}
            </div>
            <dl className="mt-5 space-y-3 border-t border-line pt-4 text-sm">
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
            <button
              type="submit"
              className="mt-6 w-full rounded-full bg-ink px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-ink-soft"
            >
              Place Order
            </button>
            <p className="mt-3 flex items-center justify-center gap-1.5 text-xs text-muted">
              <Shield className="h-3.5 w-3.5" /> Secure, encrypted checkout
            </p>
          </div>
        </aside>
      </form>
    </div>
  );
}
