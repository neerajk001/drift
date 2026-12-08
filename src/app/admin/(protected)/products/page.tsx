"use client";

import { useMemo, useState } from "react";
import type { Product } from "@/lib/types";
import { useStore } from "@/lib/store";
import { cn, formatPrice } from "@/lib/utils";
import { ProductForm } from "@/components/admin/product-form";
import { Edit, Plus, Search, Trash } from "@/components/icons";

const STATUS_STYLE: Record<string, string> = {
  active: "bg-emerald-50 text-emerald-700 border-emerald-200",
  draft: "bg-slate-100 text-slate-600 border-slate-200",
  out_of_stock: "bg-rose-50 text-rose-700 border-rose-200",
};

const STATUS_LABEL: Record<string, string> = {
  active: "Active",
  draft: "Draft",
  out_of_stock: "Out of Stock",
};

export default function AdminProductsPage() {
  const { products, addProduct, updateProduct, deleteProduct } = useStore();
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("all");
  const [status, setStatus] = useState("all");
  const [editing, setEditing] = useState<Product | null>(null);
  const [open, setOpen] = useState(false);

  const categories = useMemo(
    () => Array.from(new Set(products.map((p) => p.category))),
    [products],
  );

  const filtered = useMemo(
    () =>
      products.filter((p) => {
        if (query && !p.name.toLowerCase().includes(query.toLowerCase()))
          return false;
        if (category !== "all" && p.category !== category) return false;
        if (status !== "all" && p.status !== status) return false;
        return true;
      }),
    [products, query, category, status],
  );

  const openAdd = () => {
    setEditing(null);
    setOpen(true);
  };
  const openEdit = (p: Product) => {
    setEditing(p);
    setOpen(true);
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center gap-3">
        <div className="flex flex-1 items-center gap-2 rounded-full border border-line bg-white px-4 py-2.5">
          <Search className="h-4 w-4 text-muted" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search products…"
            className="w-full bg-transparent text-sm outline-none placeholder:text-muted"
          />
        </div>
        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          className="rounded-full border border-line bg-white px-4 py-2.5 text-sm outline-none"
        >
          <option value="all">All categories</option>
          {categories.map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </select>
        <select
          value={status}
          onChange={(e) => setStatus(e.target.value)}
          className="rounded-full border border-line bg-white px-4 py-2.5 text-sm outline-none"
        >
          <option value="all">All status</option>
          <option value="active">Active</option>
          <option value="draft">Draft</option>
          <option value="out_of_stock">Out of Stock</option>
        </select>
        <button
          type="button"
          onClick={openAdd}
          className="flex items-center gap-2 rounded-full bg-ink px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-ink-soft"
        >
          <Plus className="h-4 w-4" /> Add Product
        </button>
      </div>

      <div className="overflow-hidden rounded-2xl border border-line bg-white">
        <div className="hidden overflow-x-auto lg:block">
          <table className="w-full text-left text-sm">
            <thead className="border-b border-line text-xs uppercase tracking-wider text-muted">
              <tr>
                <th className="px-6 py-3 font-medium">Product</th>
                <th className="px-6 py-3 font-medium">Category</th>
                <th className="px-6 py-3 font-medium">Price</th>
                <th className="px-6 py-3 font-medium">Stock</th>
                <th className="px-6 py-3 font-medium">Status</th>
                <th className="px-6 py-3 text-right font-medium">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((p) => (
                <tr key={p.id} className="border-b border-line last:border-0">
                  <td className="px-6 py-3.5">
                    <div className="flex items-center gap-3">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={p.images[0]}
                        alt={p.name}
                        className="h-11 w-11 rounded-lg object-cover"
                      />
                      <span className="font-medium">{p.name}</span>
                    </div>
                  </td>
                  <td className="px-6 py-3.5 text-muted">{p.category}</td>
                  <td className="px-6 py-3.5 font-medium">
                    {formatPrice(p.price)}
                  </td>
                  <td className="px-6 py-3.5">
                    <span
                      className={cn(
                        p.stock === 0
                          ? "text-rose-600"
                          : p.stock < 25
                            ? "text-amber-600"
                            : "text-ink",
                      )}
                    >
                      {p.stock}
                    </span>
                  </td>
                  <td className="px-6 py-3.5">
                    <span
                      className={cn(
                        "rounded-full border px-2.5 py-1 text-xs font-semibold",
                        STATUS_STYLE[p.status],
                      )}
                    >
                      {STATUS_LABEL[p.status]}
                    </span>
                  </td>
                  <td className="px-6 py-3.5">
                    <div className="flex justify-end gap-1">
                      <button
                        type="button"
                        aria-label="Edit"
                        onClick={() => openEdit(p)}
                        className="grid h-8 w-8 place-items-center rounded-lg transition hover:bg-cream"
                      >
                        <Edit className="h-4 w-4" />
                      </button>
                      <button
                        type="button"
                        aria-label="Delete"
                        onClick={() => {
                          if (
                            window.confirm(`Delete “${p.name}”? This cannot be undone.`)
                          )
                            deleteProduct(p.id);
                        }}
                        className="grid h-8 w-8 place-items-center rounded-lg text-rose-600 transition hover:bg-rose-50"
                      >
                        <Trash className="h-4 w-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="divide-y divide-line lg:hidden">
          {filtered.map((p) => (
            <div key={p.id} className="flex gap-3 p-4">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={p.images[0]}
                alt={p.name}
                className="h-16 w-14 rounded-lg object-cover"
              />
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-medium">{p.name}</p>
                <p className="text-xs text-muted">{p.category}</p>
                <div className="mt-1 flex items-center gap-2">
                  <span className="text-sm font-semibold">
                    {formatPrice(p.price)}
                  </span>
                  <span
                    className={cn(
                      "rounded-full border px-2 py-0.5 text-[10px] font-semibold",
                      STATUS_STYLE[p.status],
                    )}
                  >
                    {STATUS_LABEL[p.status]}
                  </span>
                </div>
              </div>
              <div className="flex flex-col gap-1">
                <button
                  type="button"
                  aria-label="Edit"
                  onClick={() => openEdit(p)}
                  className="grid h-8 w-8 place-items-center rounded-lg transition hover:bg-cream"
                >
                  <Edit className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  aria-label="Delete"
                  onClick={() => {
                    if (window.confirm(`Delete “${p.name}”?`)) deleteProduct(p.id);
                  }}
                  className="grid h-8 w-8 place-items-center rounded-lg text-rose-600 transition hover:bg-rose-50"
                >
                  <Trash className="h-4 w-4" />
                </button>
              </div>
            </div>
          ))}
        </div>

        {filtered.length === 0 && (
          <p className="py-16 text-center text-sm text-muted">
            No products match your filters.
          </p>
        )}
      </div>

      <p className="text-xs text-muted">
        Showing {filtered.length} of {products.length} products
      </p>

      {open && (
        <ProductForm
          key={editing?.id ?? "new"}
          product={editing}
          onClose={() => setOpen(false)}
          onSave={(p) => {
            if (editing) updateProduct(p);
            else addProduct(p);
            setOpen(false);
          }}
        />
      )}
    </div>
  );
}
