"use client";

import Link from "next/link";
import { useStore } from "@/lib/store";
import type { OrderStatus } from "@/lib/types";
import { ORDER_STATUS_FLOW } from "@/lib/seed";
import { cn, formatPrice, statusStyles } from "@/lib/utils";
import { ChevronLeft, MapPin } from "@/components/icons";

const ALL_STATUS: OrderStatus[] = [...ORDER_STATUS_FLOW, "Cancelled"];

export function AdminOrderDetail({ id }: { id: string }) {
  const { getOrder, updateOrderStatus, hydrated } = useStore();
  const order = getOrder(id);

  if (!hydrated) {
    return <p className="py-20 text-center text-sm text-muted">Loading…</p>;
  }

  if (!order) {
    return (
      <div className="py-20 text-center">
        <p className="text-sm text-muted">Order {id} not found.</p>
        <Link
          href="/admin/orders"
          className="mt-3 inline-block text-sm font-semibold underline"
        >
          Back to orders
        </Link>
      </div>
    );
  }

  const totalQty = order.items.reduce((s, i) => s + i.qty, 0);

  return (
    <div className="space-y-6">
      <Link
        href="/admin/orders"
        className="inline-flex items-center gap-1 text-sm text-muted hover:text-ink"
      >
        <ChevronLeft className="h-4 w-4" /> Back to orders
      </Link>

      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold">Order #{order.id}</h2>
          <p className="text-sm text-muted">
            Placed on {order.createdAt.slice(0, 10)} · {order.paymentMethod}
          </p>
        </div>
        <div className="flex items-center gap-3">
          <span
            className={cn(
              "rounded-full border px-3 py-1.5 text-xs font-semibold",
              statusStyles[order.status],
            )}
          >
            {order.status}
          </span>
          <select
            value={order.status}
            onChange={(e) =>
              updateOrderStatus(order.id, e.target.value as OrderStatus)
            }
            className="rounded-full border border-line bg-white px-4 py-2 text-sm outline-none"
          >
            {ALL_STATUS.map((s) => (
              <option key={s} value={s}>
                Mark as {s}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="space-y-6 lg:col-span-2">
          <div className="rounded-2xl border border-line bg-white p-6">
            <h3 className="text-sm font-semibold uppercase tracking-wider text-muted">
              Items ({totalQty})
            </h3>
            <div className="mt-4 divide-y divide-line">
              {order.items.map((it) => (
                <div
                  key={`${it.productId}-${it.size}-${it.color}`}
                  className="flex gap-4 py-4 first:pt-0 last:pb-0"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={it.image}
                    alt={it.name}
                    className="h-16 w-14 rounded-lg object-cover"
                  />
                  <div className="flex-1">
                    <p className="text-sm font-medium">{it.name}</p>
                    <p className="mt-0.5 text-xs text-muted">
                      Size: {it.size} · Color: {it.color} · Qty {it.qty}
                    </p>
                  </div>
                  <span className="text-sm font-semibold">
                    {formatPrice(it.price * it.qty)}
                  </span>
                </div>
              ))}
            </div>
            <dl className="mt-4 space-y-2 border-t border-line pt-4 text-sm">
              <div className="flex justify-between">
                <dt className="text-muted">Subtotal</dt>
                <dd>{formatPrice(order.subtotal)}</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-muted">Shipping</dt>
                <dd>
                  {order.shipping === 0 ? "Free" : formatPrice(order.shipping)}
                </dd>
              </div>
              <div className="flex justify-between border-t border-line pt-2 text-base font-bold">
                <dt>Total</dt>
                <dd>{formatPrice(order.total)}</dd>
              </div>
            </dl>
          </div>

          <div className="rounded-2xl border border-line bg-white p-6">
            <h3 className="text-sm font-semibold uppercase tracking-wider text-muted">
              Timeline
            </h3>
            <ul className="mt-4 space-y-4">
              {order.timeline.map((t, i) => (
                <li key={i} className="flex gap-3">
                  <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-ink" />
                  <div>
                    <p className="text-sm font-medium">{t.status}</p>
                    <p className="text-xs text-muted">{t.date}</p>
                    {t.note && (
                      <p className="text-xs text-muted">{t.note}</p>
                    )}
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="space-y-6">
          <div className="rounded-2xl border border-line bg-white p-6">
            <h3 className="text-sm font-semibold uppercase tracking-wider text-muted">
              Customer
            </h3>
            <p className="mt-3 font-medium">{order.customerName}</p>
            <p className="text-sm text-muted">{order.customerEmail}</p>
            <Link
              href="/admin/customers"
              className="mt-3 inline-block text-sm font-semibold underline"
            >
              View Customer
            </Link>
          </div>

          <div className="rounded-2xl border border-line bg-white p-6">
            <h3 className="flex items-center gap-2 text-sm font-semibold uppercase tracking-wider text-muted">
              <MapPin className="h-4 w-4" /> Shipping Address
            </h3>
            <p className="mt-3 text-sm text-ink/80">{order.address.line1}</p>
            <p className="text-sm text-ink/80">
              {order.address.city}, {order.address.state}{" "}
              {order.address.pincode}
            </p>
            <p className="text-sm text-ink/80">{order.address.country}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
