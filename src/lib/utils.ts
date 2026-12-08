import type { OrderStatus } from "./types";

export function cn(...classes: (string | false | null | undefined)[]) {
  return classes.filter(Boolean).join(" ");
}

export function formatPrice(value: number) {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(value);
}

export function formatNumber(value: number) {
  return new Intl.NumberFormat("en-IN").format(value);
}

export function formatDate(value: string) {
  const d = new Date(value);
  if (Number.isNaN(d.getTime())) return value;
  return d.toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

export function slugify(value: string) {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

export function uid(prefix = "id") {
  return `${prefix}-${Math.random().toString(36).slice(2, 9)}`;
}

export function discountPercent(price: number, compareAt?: number) {
  if (!compareAt || compareAt <= price) return 0;
  return Math.round(((compareAt - price) / compareAt) * 100);
}

export const statusStyles: Record<OrderStatus, string> = {
  Placed: "bg-slate-100 text-slate-700 border-slate-200",
  Processing: "bg-amber-50 text-amber-700 border-amber-200",
  Packed: "bg-indigo-50 text-indigo-700 border-indigo-200",
  Shipped: "bg-blue-50 text-blue-700 border-blue-200",
  "Out for Delivery": "bg-purple-50 text-purple-700 border-purple-200",
  Delivered: "bg-emerald-50 text-emerald-700 border-emerald-200",
  Cancelled: "bg-rose-50 text-rose-700 border-rose-200",
};

export const statusDot: Record<OrderStatus, string> = {
  Placed: "bg-slate-400",
  Processing: "bg-amber-500",
  Packed: "bg-indigo-500",
  Shipped: "bg-blue-500",
  "Out for Delivery": "bg-purple-500",
  Delivered: "bg-emerald-500",
  Cancelled: "bg-rose-500",
};
