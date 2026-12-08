"use client";

import { useMemo, useState } from "react";
import { useStore } from "@/lib/store";
import { formatPrice, uid } from "@/lib/utils";
import { Plus, Search, X } from "@/components/icons";

export default function AdminCustomersPage() {
  const { customers, orders, addCustomer } = useStore();
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", phone: "", city: "" });

  const rows = useMemo(() => {
    const withStats = customers.map((c) => {
      const mine = orders.filter(
        (o) => o.customerEmail.toLowerCase() === c.email.toLowerCase(),
      );
      return {
        ...c,
        orderCount: mine.length,
        spent: mine.reduce((s, o) => s + o.total, 0),
      };
    });
    if (!query) return withStats;
    return withStats.filter((c) =>
      `${c.name} ${c.email}`.toLowerCase().includes(query.toLowerCase()),
    );
  }, [customers, orders, query]);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.email) return;
    addCustomer({
      id: uid("c"),
      name: form.name,
      email: form.email,
      phone: form.phone,
      address: {
        line1: "—",
        city: form.city || "—",
        state: "—",
        pincode: "—",
        country: "India",
      },
      joined: new Date().toISOString().slice(0, 10),
    });
    setForm({ name: "", email: "", phone: "", city: "" });
    setOpen(false);
  };

  const input =
    "w-full rounded-lg border border-line px-3.5 py-2.5 text-sm outline-none transition focus:border-ink";

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center gap-3">
        <div className="flex flex-1 items-center gap-2 rounded-full border border-line bg-white px-4 py-2.5">
          <Search className="h-4 w-4 text-muted" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search customers…"
            className="w-full bg-transparent text-sm outline-none placeholder:text-muted"
          />
        </div>
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="flex items-center gap-2 rounded-full bg-ink px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-ink-soft"
        >
          <Plus className="h-4 w-4" /> Add Customer
        </button>
      </div>

      <div className="overflow-hidden rounded-2xl border border-line bg-white">
        <div className="hidden overflow-x-auto lg:block">
          <table className="w-full text-left text-sm">
            <thead className="border-b border-line text-xs uppercase tracking-wider text-muted">
              <tr>
                <th className="px-6 py-3 font-medium">Name</th>
                <th className="px-6 py-3 font-medium">Email</th>
                <th className="px-6 py-3 font-medium">Orders</th>
                <th className="px-6 py-3 font-medium">Total Spent</th>
                <th className="px-6 py-3 font-medium">Joined</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((c) => (
                <tr key={c.id} className="border-b border-line last:border-0">
                  <td className="px-6 py-3.5">
                    <div className="flex items-center gap-3">
                      <span className="grid h-9 w-9 place-items-center rounded-full bg-cream text-xs font-semibold">
                        {c.name
                          .split(" ")
                          .map((n) => n[0])
                          .slice(0, 2)
                          .join("")
                          .toUpperCase()}
                      </span>
                      <span className="font-medium">{c.name}</span>
                    </div>
                  </td>
                  <td className="px-6 py-3.5 text-muted">{c.email}</td>
                  <td className="px-6 py-3.5">{c.orderCount}</td>
                  <td className="px-6 py-3.5 font-medium">
                    {formatPrice(c.spent)}
                  </td>
                  <td className="px-6 py-3.5 text-muted">
                    {c.joined.slice(0, 10)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="divide-y divide-line lg:hidden">
          {rows.map((c) => (
            <div key={c.id} className="flex items-center gap-3 p-4">
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-cream text-xs font-semibold">
                {c.name
                  .split(" ")
                  .map((n) => n[0])
                  .slice(0, 2)
                  .join("")
                  .toUpperCase()}
              </span>
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-medium">{c.name}</p>
                <p className="truncate text-xs text-muted">{c.email}</p>
              </div>
              <div className="text-right">
                <p className="text-sm font-semibold">{formatPrice(c.spent)}</p>
                <p className="text-xs text-muted">{c.orderCount} orders</p>
              </div>
            </div>
          ))}
        </div>

        {rows.length === 0 && (
          <p className="py-16 text-center text-sm text-muted">
            No customers found.
          </p>
        )}
      </div>

      <p className="text-xs text-muted">
        Showing {rows.length} of {customers.length} customers
      </p>

      {open && (
        <div className="fixed inset-0 z-50 flex items-start justify-center overflow-y-auto bg-black/40 p-4 sm:p-8">
          <div className="w-full max-w-md rounded-2xl bg-white shadow-xl">
            <div className="flex items-center justify-between border-b border-line px-6 py-4">
              <h2 className="text-lg font-semibold">Add customer</h2>
              <button
                type="button"
                aria-label="Close"
                onClick={() => setOpen(false)}
              >
                <X />
              </button>
            </div>
            <form onSubmit={submit} className="space-y-4 p-6">
              <label className="block">
                <span className="mb-1.5 block text-xs font-medium">Name *</span>
                <input
                  className={input}
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="Full name"
                />
              </label>
              <label className="block">
                <span className="mb-1.5 block text-xs font-medium">Email *</span>
                <input
                  type="email"
                  className={input}
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  placeholder="name@email.com"
                />
              </label>
              <div className="grid gap-4 sm:grid-cols-2">
                <label>
                  <span className="mb-1.5 block text-xs font-medium">Phone</span>
                  <input
                    className={input}
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  />
                </label>
                <label>
                  <span className="mb-1.5 block text-xs font-medium">City</span>
                  <input
                    className={input}
                    value={form.city}
                    onChange={(e) => setForm({ ...form, city: e.target.value })}
                  />
                </label>
              </div>
              <div className="flex justify-end gap-3 border-t border-line pt-4">
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  className="rounded-full border border-line px-5 py-2.5 text-sm font-medium transition hover:bg-cream"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="rounded-full bg-ink px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-ink-soft"
                >
                  Add customer
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
