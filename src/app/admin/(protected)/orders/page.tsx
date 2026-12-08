"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { useStore } from "@/lib/store";
import { ORDER_STATUS_FLOW } from "@/lib/seed";
import { cn, formatPrice, statusStyles } from "@/lib/utils";
import { Search } from "@/components/icons";

export default function AdminOrdersPage() {
  const { orders } = useStore();
  const [query, setQuery] = useState("");
  const [status, setStatus] = useState("all");

  const filtered = useMemo(
    () =>
      orders.filter((o) => {
        if (
          query &&
          !`${o.id} ${o.customerName} ${o.customerEmail}`
            .toLowerCase()
            .includes(query.toLowerCase())
        )
          return false;
        if (status !== "all" && o.status !== status) return false;
        return true;
      }),
    [orders, query, status],
  );

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center gap-3">
        <div className="flex flex-1 items-center gap-2 rounded-full border border-line bg-white px-4 py-2.5">
          <Search className="h-4 w-4 text-muted" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search orders or customers…"
            className="w-full bg-transparent text-sm outline-none placeholder:text-muted"
          />
        </div>
        <select
          value={status}
          onChange={(e) => setStatus(e.target.value)}
          className="rounded-full border border-line bg-white px-4 py-2.5 text-sm outline-none"
        >
          <option value="all">All status</option>
          {ORDER_STATUS_FLOW.map((s) => (
            <option key={s} value={s}>
              {s}
            </option>
          ))}
          <option value="Cancelled">Cancelled</option>
        </select>
      </div>

      <div className="overflow-hidden rounded-2xl border border-line bg-white">
        <div className="hidden overflow-x-auto lg:block">
          <table className="w-full text-left text-sm">
            <thead className="border-b border-line text-xs uppercase tracking-wider text-muted">
              <tr>
                <th className="px-6 py-3 font-medium">Order</th>
                <th className="px-6 py-3 font-medium">Customer</th>
                <th className="px-6 py-3 font-medium">Items</th>
                <th className="px-6 py-3 font-medium">Amount</th>
                <th className="px-6 py-3 font-medium">Status</th>
                <th className="px-6 py-3 font-medium">Date</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((o) => (
                <tr
                  key={o.id}
                  className="border-b border-line last:border-0 hover:bg-cream/50"
                >
                  <td className="px-6 py-3.5 font-medium">
                    <Link href={`/admin/orders/${o.id}`} className="hover:underline">
                      #{o.id}
                    </Link>
                  </td>
                  <td className="px-6 py-3.5">
                    <p>{o.customerName}</p>
                    <p className="text-xs text-muted">{o.customerEmail}</p>
                  </td>
                  <td className="px-6 py-3.5 text-muted">
                    {o.items.reduce((s, i) => s + i.qty, 0)}
                  </td>
                  <td className="px-6 py-3.5 font-medium">
                    {formatPrice(o.total)}
                  </td>
                  <td className="px-6 py-3.5">
                    <span
                      className={cn(
                        "rounded-full border px-2.5 py-1 text-xs font-semibold",
                        statusStyles[o.status],
                      )}
                    >
                      {o.status}
                    </span>
                  </td>
                  <td className="px-6 py-3.5 text-muted">
                    {o.createdAt.slice(0, 10)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="divide-y divide-line lg:hidden">
          {filtered.map((o) => (
            <Link
              key={o.id}
              href={`/admin/orders/${o.id}`}
              className="flex items-center justify-between gap-3 p-4"
            >
              <div className="min-w-0">
                <p className="text-sm font-semibold">#{o.id}</p>
                <p className="truncate text-xs text-muted">{o.customerName}</p>
                <p className="text-xs text-muted">{o.createdAt.slice(0, 10)}</p>
              </div>
              <div className="text-right">
                <p className="text-sm font-semibold">{formatPrice(o.total)}</p>
                <span
                  className={cn(
                    "mt-1 inline-block rounded-full border px-2 py-0.5 text-[10px] font-semibold",
                    statusStyles[o.status],
                  )}
                >
                  {o.status}
                </span>
              </div>
            </Link>
          ))}
        </div>

        {filtered.length === 0 && (
          <p className="py-16 text-center text-sm text-muted">No orders found.</p>
        )}
      </div>

      <p className="text-xs text-muted">
        Showing {filtered.length} of {orders.length} orders
      </p>
    </div>
  );
}
