"use client";

import { useState } from "react";
import type { Product, ProductColor, ProductStatus } from "@/lib/types";
import { collections, img } from "@/lib/seed";
import { slugify, uid } from "@/lib/utils";
import { X } from "@/components/icons";

const emptyForm = {
  name: "",
  category: "T-Shirts",
  collection: "oversized-tees",
  price: "",
  compareAtPrice: "",
  stock: "50",
  status: "active" as ProductStatus,
  description: "",
  details: "",
  colors: "Black:#111111, Off White:#f4f1ea",
  sizes: "S, M, L, XL",
  image: "",
};

type FormState = typeof emptyForm;

function toForm(product: Product | null): FormState {
  if (!product) return emptyForm;
  return {
    name: product.name,
    category: product.category,
    collection: product.collection,
    price: String(product.price),
    compareAtPrice: product.compareAtPrice ? String(product.compareAtPrice) : "",
    stock: String(product.stock),
    status: product.status,
    description: product.description,
    details: product.details.join("\n"),
    colors: product.colors.map((c) => `${c.name}:${c.hex}`).join(", "),
    sizes: product.sizes.join(", "),
    image: product.images.join(", "),
  };
}

function parseColors(value: string): ProductColor[] {
  return value
    .split(",")
    .map((part) => part.trim())
    .filter(Boolean)
    .map((part) => {
      const [name, hex] = part.split(":").map((s) => s.trim());
      return { name: name || "Black", hex: hex || "#111111" };
    });
}

export function ProductForm({
  product,
  onClose,
  onSave,
}: {
  product: Product | null;
  onClose: () => void;
  onSave: (product: Product) => void;
}) {
  const [form, setForm] = useState<FormState>(() => toForm(product));
  const [error, setError] = useState("");

  const set = <K extends keyof FormState>(key: K, value: FormState[K]) =>
    setForm((f) => ({ ...f, [key]: value }));

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.price) {
      setError("Name and price are required.");
      return;
    }
    const price = Number(form.price);
    const stock = Number(form.stock) || 0;
    const images = form.image.trim()
      ? form.image.split(",").map((s) => s.trim()).filter(Boolean)
      : [img(`drift-${slugify(form.name) || uid("p")}`)];
    const status: ProductStatus =
      stock === 0 ? "out_of_stock" : form.status;

    const saved: Product = {
      id: product?.id ?? uid("p"),
      slug: product?.slug ?? slugify(form.name),
      name: form.name,
      price,
      compareAtPrice: form.compareAtPrice ? Number(form.compareAtPrice) : undefined,
      collection: form.collection,
      category: form.category,
      images,
      colors: parseColors(form.colors),
      sizes: form.sizes.split(",").map((s) => s.trim()).filter(Boolean),
      stock,
      status,
      rating: product?.rating ?? 4.5,
      reviews: product?.reviews ?? 0,
      description: form.description || "A new DRIFT piece.",
      details: form.details
        ? form.details.split("\n").map((s) => s.trim()).filter(Boolean)
        : ["Premium fabric", "Everyday fit"],
      badge: product?.badge,
      createdAt: product?.createdAt ?? new Date().toISOString().slice(0, 10),
    };
    onSave(saved);
  };

  const input =
    "w-full rounded-lg border border-line px-3.5 py-2.5 text-sm outline-none transition focus:border-ink";

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center overflow-y-auto bg-black/40 p-4 sm:p-8">
      <div className="w-full max-w-2xl rounded-2xl bg-white shadow-xl">
        <div className="flex items-center justify-between border-b border-line px-6 py-4">
          <h2 className="text-lg font-semibold">
            {product ? "Edit product" : "Add product"}
          </h2>
          <button type="button" aria-label="Close" onClick={onClose}>
            <X />
          </button>
        </div>

        <form onSubmit={submit} className="space-y-4 p-6">
          <label className="block">
            <span className="mb-1.5 block text-xs font-medium">Product name *</span>
            <input
              className={input}
              value={form.name}
              onChange={(e) => set("name", e.target.value)}
              placeholder="Chaos Oversized Tee"
            />
          </label>

          <div className="grid gap-4 sm:grid-cols-2">
            <label>
              <span className="mb-1.5 block text-xs font-medium">Category</span>
              <input
                className={input}
                value={form.category}
                onChange={(e) => set("category", e.target.value)}
              />
            </label>
            <label>
              <span className="mb-1.5 block text-xs font-medium">Collection</span>
              <select
                className={input}
                value={form.collection}
                onChange={(e) => set("collection", e.target.value)}
              >
                {collections.map((c) => (
                  <option key={c.slug} value={c.slug}>
                    {c.name}
                  </option>
                ))}
              </select>
            </label>
          </div>

          <div className="grid gap-4 sm:grid-cols-3">
            <label>
              <span className="mb-1.5 block text-xs font-medium">Price (₹) *</span>
              <input
                type="number"
                className={input}
                value={form.price}
                onChange={(e) => set("price", e.target.value)}
                placeholder="1299"
              />
            </label>
            <label>
              <span className="mb-1.5 block text-xs font-medium">
                Compare at (₹)
              </span>
              <input
                type="number"
                className={input}
                value={form.compareAtPrice}
                onChange={(e) => set("compareAtPrice", e.target.value)}
                placeholder="1599"
              />
            </label>
            <label>
              <span className="mb-1.5 block text-xs font-medium">Stock</span>
              <input
                type="number"
                className={input}
                value={form.stock}
                onChange={(e) => set("stock", e.target.value)}
              />
            </label>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <label>
              <span className="mb-1.5 block text-xs font-medium">Status</span>
              <select
                className={input}
                value={form.status}
                onChange={(e) =>
                  set("status", e.target.value as ProductStatus)
                }
              >
                <option value="active">Active</option>
                <option value="draft">Draft</option>
                <option value="out_of_stock">Out of stock</option>
              </select>
            </label>
            <label>
              <span className="mb-1.5 block text-xs font-medium">
                Image URL(s)
              </span>
              <input
                className={input}
                value={form.image}
                onChange={(e) => set("image", e.target.value)}
                placeholder="Leave blank for auto placeholder"
              />
            </label>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <label>
              <span className="mb-1.5 block text-xs font-medium">
                Sizes (comma separated)
              </span>
              <input
                className={input}
                value={form.sizes}
                onChange={(e) => set("sizes", e.target.value)}
              />
            </label>
            <label>
              <span className="mb-1.5 block text-xs font-medium">
                Colors (name:hex)
              </span>
              <input
                className={input}
                value={form.colors}
                onChange={(e) => set("colors", e.target.value)}
              />
            </label>
          </div>

          <label className="block">
            <span className="mb-1.5 block text-xs font-medium">Description</span>
            <textarea
              rows={2}
              className={input}
              value={form.description}
              onChange={(e) => set("description", e.target.value)}
            />
          </label>

          <label className="block">
            <span className="mb-1.5 block text-xs font-medium">
              Details (one per line)
            </span>
            <textarea
              rows={3}
              className={input}
              value={form.details}
              onChange={(e) => set("details", e.target.value)}
            />
          </label>

          {error && (
            <p className="rounded-lg bg-rose-50 px-3.5 py-2.5 text-xs text-rose-600">
              {error}
            </p>
          )}

          <div className="flex justify-end gap-3 border-t border-line pt-4">
            <button
              type="button"
              onClick={onClose}
              className="rounded-full border border-line px-5 py-2.5 text-sm font-medium transition hover:bg-cream"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="rounded-full bg-ink px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-ink-soft"
            >
              {product ? "Save changes" : "Add product"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
