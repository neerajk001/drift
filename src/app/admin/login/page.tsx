"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useStore } from "@/lib/store";
import { ProductImage } from "@/components/product-card";
import { Check } from "@/components/icons";

export default function AdminLoginPage() {
  const router = useRouter();
  const { adminLogin } = useStore();
  const [email, setEmail] = useState("admin@drift.com");
  const [password, setPassword] = useState("admin123");
  const [remember, setRemember] = useState(true);
  const [error, setError] = useState("");

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (adminLogin(email, password)) {
      router.push("/admin");
    } else {
      setError("Invalid email or password. Try admin@drift.com / admin123");
    }
  };

  return (
    <div className="grid min-h-screen lg:grid-cols-2">
      <div className="flex items-center justify-center px-6 py-14">
        <div className="w-full max-w-sm">
          <Link href="/" className="text-2xl font-black tracking-[0.32em]">
            DRIFT
          </Link>
          <p className="mt-1 text-xs font-medium uppercase tracking-[0.25em] text-muted">
            Admin Portal
          </p>

          <h1 className="mt-10 text-3xl font-bold">Welcome back</h1>
          <p className="mt-2 text-sm text-muted">Login to manage your store.</p>

          <form onSubmit={submit} className="mt-8 space-y-5">
            <label className="block">
              <span className="mb-1.5 block text-xs font-medium">Email</span>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full rounded-lg border border-line px-3.5 py-3 text-sm outline-none transition focus:border-ink"
              />
            </label>
            <label className="block">
              <span className="mb-1.5 block text-xs font-medium">Password</span>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full rounded-lg border border-line px-3.5 py-3 text-sm outline-none transition focus:border-ink"
              />
            </label>

            <div className="flex items-center justify-between text-xs">
              <button
                type="button"
                onClick={() => setRemember((v) => !v)}
                className="flex items-center gap-2 text-muted"
              >
                <span
                  className={`grid h-4 w-4 place-items-center rounded border ${
                    remember ? "border-ink bg-ink text-white" : "border-line"
                  }`}
                >
                  {remember && <Check className="h-3 w-3" />}
                </span>
                Remember me
              </button>
              <span className="text-muted">Forgot password?</span>
            </div>

            {error && (
              <p className="rounded-lg bg-rose-50 px-3.5 py-2.5 text-xs text-rose-600">
                {error}
              </p>
            )}

            <button
              type="submit"
              className="w-full rounded-full bg-ink px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-ink-soft"
            >
              Login
            </button>
          </form>

          <div className="mt-6 rounded-xl bg-cream p-4 text-xs text-ink/70">
            <p className="font-semibold text-ink">Demo credentials</p>
            <p className="mt-1">Email: admin@drift.com</p>
            <p>Password: admin123</p>
          </div>

          <Link
            href="/"
            className="mt-6 inline-block text-xs text-muted hover:text-ink"
          >
            ← Back to store
          </Link>
        </div>
      </div>

      <div className="relative hidden lg:block">
        <ProductImage
          src="https://picsum.photos/seed/drift-admin/1200/1600"
          alt="DRIFT"
          sizes="50vw"
          className="absolute inset-0 h-full w-full"
        />
        <div className="absolute inset-0 bg-black/50" />
        <div className="absolute bottom-12 left-12 right-12 text-white">
          <p className="text-3xl font-black uppercase leading-tight">
            Manage your store, end to end.
          </p>
          <p className="mt-3 max-w-md text-sm text-white/70">
            Products, orders, customers and analytics — all in one place.
          </p>
        </div>
      </div>
    </div>
  );
}
