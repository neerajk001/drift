import Link from "next/link";
import { collections } from "@/lib/seed";

export function Footer() {
  return (
    <footer className="mt-20 border-t border-line bg-ink text-white">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 lg:grid-cols-4 lg:px-8">
        <div className="lg:col-span-1">
          <p className="text-2xl font-black tracking-[0.3em]">DRIFT</p>
          <p className="mt-3 max-w-xs text-sm text-white/60">
            Streetwear for those who move different. Everyday pieces, made to
            last.
          </p>
          <div className="mt-5 flex gap-3">
            {["IG", "TT", "YT", "X"].map((s) => (
              <span
                key={s}
                className="grid h-9 w-9 place-items-center rounded-full border border-white/20 text-xs font-semibold text-white/70"
              >
                {s}
              </span>
            ))}
          </div>
        </div>

        <div>
          <p className="text-xs font-semibold uppercase tracking-widest text-white/50">
            Shop
          </p>
          <ul className="mt-4 space-y-2.5 text-sm">
            {collections.map((c) => (
              <li key={c.slug}>
                <Link
                  href={`/collections/${c.slug}`}
                  className="text-white/70 transition hover:text-white"
                >
                  {c.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="text-xs font-semibold uppercase tracking-widest text-white/50">
            Support
          </p>
          <ul className="mt-4 space-y-2.5 text-sm">
            {[
              ["Order Tracking", "/profile"],
              ["Shipping & Returns", "/profile"],
              ["Size Guide", "/collections"],
              ["Contact Us", "/profile"],
              ["FAQs", "/profile"],
            ].map(([label, href]) => (
              <li key={label}>
                <Link
                  href={href}
                  className="text-white/70 transition hover:text-white"
                >
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="text-xs font-semibold uppercase tracking-widest text-white/50">
            Stay in the loop
          </p>
          <p className="mt-4 text-sm text-white/60">
            Join the list for early drops and members-only offers.
          </p>
          <form className="mt-4 flex overflow-hidden rounded-full border border-white/20">
            <input
              type="email"
              placeholder="Email address"
              className="w-full bg-transparent px-4 py-2.5 text-sm text-white outline-none placeholder:text-white/40"
            />
            <button
              type="button"
              className="shrink-0 bg-white px-4 py-2.5 text-sm font-semibold text-ink"
            >
              Join
            </button>
          </form>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-4 py-5 text-xs text-white/50 sm:flex-row sm:px-6 lg:px-8">
          <p>© {new Date().getFullYear()} DRIFT Apparel. All rights reserved.</p>
          <div className="flex gap-5">
            <Link href="/admin/login" className="transition hover:text-white">
              Admin Portal
            </Link>
            <span>Privacy</span>
            <span>Terms</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
