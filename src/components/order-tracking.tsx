"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useStore } from "@/lib/store";
import { ORDER_STATUS_FLOW } from "@/lib/seed";
import { cn, formatPrice, statusStyles } from "@/lib/utils";
import { Check, ChevronRight } from "@/components/icons";

export function OrderTracking({ id }: { id: string }) {
  const params = useSearchParams();
  const isNew = params.get("new") === "1";
  const { getOrder, hydrated } = useStore();
  const order = getOrder(id);

  if (!hydrated) {
    return <div className="mx-auto max-w-3xl px-4 py-20 text-center text-muted">Loading…</div>;
  }

  if (!order) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-24 text-center">
        <h1 className="text-2xl font-bold">Order not found</h1>
        <p className="mt-2 text-sm text-muted">
          We couldn&apos;t find an order with ID {id}.
        </p>
        <Link
          href="/collections"
          className="mt-6 inline-block rounded-full bg-ink px-6 py-3 text-sm font-semibold text-white"
        >
          Back to shop
        </Link>
      </div>
    );
  }

  const isCancelled = order.status === "Cancelled";
  const currentIndex = ORDER_STATUS_FLOW.indexOf(order.status);

  return (
    <div className="mx-auto max-w-3xl px-4 py-8 sm:px-6 lg:px-8">
      {isNew && (
        <div className="mb-6 flex items-center gap-3 rounded-2xl bg-emerald-50 p-5">
          <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-emerald-600 text-white">
            <Check className="h-5 w-5" />
          </span>
          <div>
            <p className="text-sm font-semibold text-emerald-800">
              Thank you! Your order is confirmed.
            </p>
            <p className="text-xs text-emerald-700">
              We&apos;ve emailed a confirmation to {order.customerEmail}.
            </p>
          </div>
        </div>
      )}

      <nav className="flex items-center gap-1 text-xs text-muted">
        <Link href="/profile" className="hover:text-ink">
          My Account
        </Link>
        <ChevronRight className="h-3 w-3" />
        <span className="text-ink">Order {order.id}</span>
      </nav>

      <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold sm:text-3xl">Order #{order.id}</h1>
          <p className="mt-1 text-sm text-muted">
            Placed on {order.createdAt.slice(0, 10)} · {order.paymentMethod}
          </p>
        </div>
        <span
          className={cn(
            "rounded-full border px-3 py-1.5 text-xs font-semibold",
            statusStyles[order.status],
          )}
        >
          {order.status}
        </span>
      </div>

      <section className="mt-8 rounded-2xl border border-line p-6">
        <h2 className="text-sm font-semibold uppercase tracking-wider text-muted">
          Tracking
        </h2>

        {isCancelled ? (
          <div className="mt-5 rounded-xl bg-rose-50 p-4 text-sm text-rose-700">
            This order was cancelled. If you paid online, your refund will be
            processed within 5–7 business days.
          </div>
        ) : (
          <ol className="mt-6 space-y-0">
            {ORDER_STATUS_FLOW.map((step, i) => {
              const entry = order.timeline.find((t) => t.status === step);
              const done = i <= currentIndex;
              const isCurrent = i === currentIndex;
              return (
                <li key={step} className="flex gap-4">
                  <div className="flex flex-col items-center">
                    <span
                      className={cn(
                        "grid h-6 w-6 shrink-0 place-items-center rounded-full border-2",
                        done
                          ? "border-emerald-600 bg-emerald-600 text-white"
                          : "border-line bg-paper text-transparent",
                      )}
                    >
                      <Check className="h-3.5 w-3.5" />
                    </span>
                    {i < ORDER_STATUS_FLOW.length - 1 && (
                      <span
                        className={cn(
                          "w-0.5 flex-1",
                          i < currentIndex ? "bg-emerald-600" : "bg-line",
                        )}
                      />
                    )}
                  </div>
                  <div className={cn("pb-7", i === ORDER_STATUS_FLOW.length - 1 && "pb-0")}>
                    <p
                      className={cn(
                        "text-sm font-semibold",
                        isCurrent ? "text-ink" : done ? "text-ink/80" : "text-muted",
                      )}
                    >
                      {step}
                    </p>
                    <p className="text-xs text-muted">
                      {entry?.date ??
                        (i <= currentIndex ? "Completed" : "Expected soon")}
                    </p>
                    {entry?.note && (
                      <p className="mt-0.5 text-xs text-muted">{entry.note}</p>
                    )}
                  </div>
                </li>
              );
            })}
          </ol>
        )}
      </section>

      <section className="mt-6 rounded-2xl border border-line p-6">
        <h2 className="text-sm font-semibold uppercase tracking-wider text-muted">
          Items ({order.items.length})
        </h2>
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
                className="h-20 w-16 rounded-lg object-cover"
              />
              <div className="flex-1">
                <p className="text-sm font-medium">{it.name}</p>
                <p className="mt-1 text-xs text-muted">
                  Size: {it.size} · Color: {it.color} · Qty {it.qty}
                </p>
              </div>
              <span className="text-sm font-semibold">
                {formatPrice(it.price * it.qty)}
              </span>
            </div>
          ))}
        </div>
      </section>

      <div className="mt-6 grid gap-6 sm:grid-cols-2">
        <section className="rounded-2xl border border-line p-6">
          <h2 className="text-sm font-semibold uppercase tracking-wider text-muted">
            Shipping Address
          </h2>
          <p className="mt-3 text-sm font-medium">{order.customerName}</p>
          <p className="mt-1 text-sm text-ink/70">{order.address.line1}</p>
          <p className="text-sm text-ink/70">
            {order.address.city}, {order.address.state} {order.address.pincode}
          </p>
          <p className="text-sm text-ink/70">{order.address.country}</p>
          <p className="mt-2 text-sm text-muted">{order.customerEmail}</p>
        </section>

        <section className="rounded-2xl border border-line p-6">
          <h2 className="text-sm font-semibold uppercase tracking-wider text-muted">
            Payment Summary
          </h2>
          <dl className="mt-3 space-y-2 text-sm">
            <div className="flex justify-between">
              <dt className="text-muted">Subtotal</dt>
              <dd>{formatPrice(order.subtotal)}</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-muted">Shipping</dt>
              <dd>{order.shipping === 0 ? "Free" : formatPrice(order.shipping)}</dd>
            </div>
            <div className="flex justify-between border-t border-line pt-2 text-base font-bold">
              <dt>Total</dt>
              <dd>{formatPrice(order.total)}</dd>
            </div>
          </dl>
        </section>
      </div>

      <div className="mt-8 flex justify-center">
        <Link
          href="/collections"
          className="rounded-full border border-ink px-6 py-3 text-sm font-semibold transition hover:bg-cream"
        >
          Continue shopping
        </Link>
      </div>
    </div>
  );
}
