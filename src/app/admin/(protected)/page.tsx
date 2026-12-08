"use client";

import Link from "next/link";
import { useStore } from "@/lib/store";
import { revenueSeries } from "@/lib/seed";
import { cn, formatNumber, formatPrice, statusStyles } from "@/lib/utils";
import { Box, Package, TrendingUp, Users } from "@/components/icons";

export default function AdminDashboard() {
  const { orders, customers, products } = useStore();

  const valid = orders.filter((o) => o.status !== "Cancelled");
  const revenue = valid.reduce((s, o) => s + o.total, 0);
  const aov = valid.length ? Math.round(revenue / valid.length) : 0;
  const recent = orders.slice(0, 6);
  const lowStock = products.filter((p) => p.stock > 0 && p.stock < 25);

  const stats = [
    {
      label: "Total Revenue",
      value: formatPrice(revenue),
      delta: "+12.3%",
      icon: TrendingUp,
    },
    {
      label: "Total Orders",
      value: formatNumber(orders.length),
      delta: "+11%",
      icon: Package,
    },
    {
      label: "Total Customers",
      value: formatNumber(customers.length),
      delta: "+22%",
      icon: Users,
    },
    {
      label: "Avg. Order Value",
      value: formatPrice(aov),
      delta: "+8%",
      icon: Box,
    },
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h2 className="text-xl font-bold">Dashboard</h2>
          <p className="text-sm text-muted">
            Overview of your store performance.
          </p>
        </div>
        <select className="rounded-full border border-line bg-white px-4 py-2 text-sm outline-none">
          <option>Last 30 days</option>
          <option>Last 7 days</option>
          <option>This year</option>
        </select>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((s) => (
          <div
            key={s.label}
            className="rounded-2xl border border-line bg-white p-5"
          >
            <div className="flex items-center justify-between">
              <span className="grid h-10 w-10 place-items-center rounded-full bg-cream">
                <s.icon className="h-5 w-5" />
              </span>
              <span className="text-xs font-semibold text-emerald-600">
                {s.delta}
              </span>
            </div>
            <p className="mt-4 text-2xl font-bold">{s.value}</p>
            <p className="text-xs text-muted">{s.label}</p>
          </div>
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="rounded-2xl border border-line bg-white p-6 lg:col-span-2">
          <div className="flex items-center justify-between">
            <h3 className="font-semibold">Revenue Overview</h3>
            <span className="text-xs text-muted">₹ per day</span>
          </div>
          <LineChart data={revenueSeries} />
        </div>

        <div className="rounded-2xl border border-line bg-white p-6">
          <h3 className="font-semibold">Inventory Alerts</h3>
          <p className="mt-1 text-xs text-muted">
            {lowStock.length} products running low
          </p>
          <div className="mt-4 space-y-3">
            {lowStock.slice(0, 5).map((p) => (
              <Link
                key={p.id}
                href="/admin/products"
                className="flex items-center gap-3"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={p.images[0]}
                  alt={p.name}
                  className="h-10 w-10 rounded-lg object-cover"
                />
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-medium">{p.name}</p>
                  <p className="text-xs text-muted">{p.stock} left</p>
                </div>
                <span className="text-xs font-semibold text-amber-600">
                  Low
                </span>
              </Link>
            ))}
            {lowStock.length === 0 && (
              <p className="text-sm text-muted">All products well stocked.</p>
            )}
          </div>
        </div>
      </div>

      <div className="rounded-2xl border border-line bg-white">
        <div className="flex items-center justify-between p-6 pb-3">
          <h3 className="font-semibold">Recent Orders</h3>
          <Link
            href="/admin/orders"
            className="text-sm font-medium text-muted hover:text-ink"
          >
            View all
          </Link>
        </div>

        <div className="hidden overflow-x-auto md:block">
          <table className="w-full text-left text-sm">
            <thead className="border-y border-line text-xs uppercase tracking-wider text-muted">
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
              {recent.map((o) => (
                <tr key={o.id} className="border-b border-line last:border-0">
                  <td className="px-6 py-3.5 font-medium">
                    <Link href={`/admin/orders/${o.id}`} className="hover:underline">
                      #{o.id}
                    </Link>
                  </td>
                  <td className="px-6 py-3.5">{o.customerName}</td>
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

        <div className="divide-y divide-line md:hidden">
          {recent.map((o) => (
            <Link
              key={o.id}
              href={`/admin/orders/${o.id}`}
              className="flex items-center justify-between gap-3 p-4"
            >
              <div>
                <p className="text-sm font-semibold">#{o.id}</p>
                <p className="text-xs text-muted">{o.customerName}</p>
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
      </div>
    </div>
  );
}

function LineChart({
  data,
}: {
  data: { label: string; value: number }[];
}) {
  const w = 640;
  const h = 220;
  const pad = 28;
  const max = Math.max(...data.map((d) => d.value)) * 1.15;
  const min = 0;
  const stepX = (w - pad * 2) / (data.length - 1);
  const points = data.map((d, i) => {
    const x = pad + i * stepX;
    const y = h - pad - ((d.value - min) / (max - min)) * (h - pad * 2);
    return [x, y] as const;
  });
  const line = points.map((p) => p.join(",")).join(" ");
  const area = `${pad},${h - pad} ${line} ${w - pad},${h - pad}`;

  return (
    <div className="mt-4">
      <svg viewBox={`0 0 ${w} ${h}`} className="h-56 w-full">
        <defs>
          <linearGradient id="rev" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#0b0b0c" stopOpacity="0.18" />
            <stop offset="100%" stopColor="#0b0b0c" stopOpacity="0" />
          </linearGradient>
        </defs>
        {[0, 1, 2, 3].map((i) => {
          const y = pad + ((h - pad * 2) / 3) * i;
          return (
            <line
              key={i}
              x1={pad}
              x2={w - pad}
              y1={y}
              y2={y}
              stroke="#e8e5df"
              strokeWidth="1"
            />
          );
        })}
        <polygon points={area} fill="url(#rev)" />
        <polyline
          points={line}
          fill="none"
          stroke="#0b0b0c"
          strokeWidth="2.5"
          strokeLinejoin="round"
          strokeLinecap="round"
        />
        {points.map((p, i) => (
          <g key={i}>
            <circle cx={p[0]} cy={p[1]} r="3.5" fill="#0b0b0c" />
            <text
              x={p[0]}
              y={h - 8}
              textAnchor="middle"
              className="fill-muted"
              style={{ fontSize: 10 }}
            >
              {data[i].label}
            </text>
          </g>
        ))}
      </svg>
    </div>
  );
}
