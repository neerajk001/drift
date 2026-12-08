"use client";

import Link from "next/link";
import Image from "next/image";
import { useEffect, useState } from "react";
import { img } from "@/lib/seed";
import { ArrowRight, ChevronLeft, ChevronRight } from "@/components/icons";

const slides = [
  {
    eyebrow: "New Season",
    title: "Wear Your Story",
    subtitle: "Streetwear for those who move different.",
    image: img("drift-hero-1", 1600, 900),
    href: "/collections",
    cta: "Shop Now",
  },
  {
    eyebrow: "Drop 04",
    title: "More Than Fashion",
    subtitle: "A community of creatives, dreamers and doers.",
    image: img("drift-hero-2", 1600, 900),
    href: "/collections/hoodies",
    cta: "Shop Hoodies",
  },
  {
    eyebrow: "Essentials",
    title: "Everyday Icons",
    subtitle: "Everyday pieces for everywhere you go.",
    image: img("drift-hero-3", 1600, 900),
    href: "/collections/oversized-tees",
    cta: "Shop Collection",
  },
];

export function Hero() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const t = setInterval(() => setIndex((i) => (i + 1) % slides.length), 6000);
    return () => clearInterval(t);
  }, []);

  const slide = slides[index];

  return (
    <section className="relative h-[78vh] min-h-[520px] w-full overflow-hidden bg-ink">
      {slides.map((s, i) => (
        <Image
          key={s.title}
          src={s.image}
          alt={s.title}
          fill
          priority={i === 0}
          sizes="100vw"
          className={`object-cover transition-opacity duration-1000 ${
            i === index ? "opacity-100" : "opacity-0"
          }`}
        />
      ))}
      <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/45 to-black/20" />

      <div className="relative mx-auto flex h-full max-w-7xl flex-col justify-end px-4 pb-16 sm:px-6 lg:justify-center lg:pb-0 lg:px-8">
        <div key={slide.title} className="max-w-xl animate-fade-up text-white">
          <span className="text-xs font-semibold uppercase tracking-[0.35em] text-white/70">
            {slide.eyebrow}
          </span>
          <h1 className="mt-4 text-5xl font-black uppercase leading-[0.95] tracking-tight sm:text-6xl lg:text-7xl">
            {slide.title}
          </h1>
          <p className="mt-4 max-w-md text-base text-white/80 sm:text-lg">
            {slide.subtitle}
          </p>
          <div className="mt-7 flex flex-wrap items-center gap-3">
            <Link
              href={slide.href}
              className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-ink transition hover:bg-white/90"
            >
              {slide.cta}
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/collections?sort=newest"
              className="inline-flex items-center rounded-full border border-white/40 px-6 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
            >
              New Arrivals
            </Link>
          </div>
        </div>

        <div className="mt-10 flex items-center gap-4 text-white/80 lg:absolute lg:bottom-10 lg:left-8">
          <button
            type="button"
            aria-label="Previous slide"
            onClick={() => setIndex((i) => (i - 1 + slides.length) % slides.length)}
            className="grid h-9 w-9 place-items-center rounded-full border border-white/30 transition hover:bg-white/10"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
          <span className="text-xs font-medium tracking-widest">
            0{index + 1} / 0{slides.length}
          </span>
          <button
            type="button"
            aria-label="Next slide"
            onClick={() => setIndex((i) => (i + 1) % slides.length)}
            className="grid h-9 w-9 place-items-center rounded-full border border-white/30 transition hover:bg-white/10"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </section>
  );
}
