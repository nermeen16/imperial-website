"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import type { Slide } from "@/lib/data";

const INTERVAL = 5500;

export default function HeroSlider({ slides }: { slides: Slide[] }) {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  const startX = useRef<number | null>(null);
  const n = slides.length;
  const go = useCallback((k: number) => setI(((k % n) + n) % n), [n]);

  useEffect(() => {
    if (paused || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setTimeout(() => go(i + 1), INTERVAL);
    return () => clearTimeout(t);
  }, [i, paused, go]);

  // في RTL: السهم اليمين = السابق، الشمال = التالي
  const onKey = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowLeft") go(i + 1);
    if (e.key === "ArrowRight") go(i - 1);
  };

  return (
    <section className="container-x pt-5">
      <div
        className="relative overflow-hidden rounded-[2rem] bg-[#4a3208] shadow-xl outline-none"
        aria-roledescription="carousel"
        aria-label="أحدث كولكشنز امبريال"
        tabIndex={0}
        onKeyDown={onKey}
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        onPointerDown={(e) => (startX.current = e.clientX)}
        onPointerUp={(e) => {
          if (startX.current === null) return;
          const dx = e.clientX - startX.current;
          if (Math.abs(dx) > 50) go(dx > 0 ? i + 1 : i - 1);
          startX.current = null;
        }}
      >
        <div className="relative h-[640px] sm:h-[560px] lg:h-[600px]">
          {slides.map((s, k) => (
            <div
              key={s.image + k}
              className={`absolute inset-0 transition-opacity duration-1000 ${k === i ? "opacity-100" : "pointer-events-none opacity-0"}`}
              aria-hidden={k !== i}
            >
              {/* خلفية من نفس الصورة */}
              <Image src={s.image} alt="" fill sizes="100vw" priority={k === 0} className="scale-110 object-cover blur-2xl brightness-[.55]" />
              <div className="absolute inset-0 bg-gradient-to-l from-[#4a3208]/85 via-[#4a3208]/40 to-transparent" />

              <div className="relative grid h-full content-center items-center gap-5 p-6 pb-14 sm:grid-cols-[1.1fr_1fr] sm:p-12 lg:px-16">
                <div className={`order-2 space-y-4 text-white transition-all duration-1000 sm:order-1 ${k === i ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"}`}>
                  <p className="text-sm font-bold text-accent-light">{s.eyebrow}</p>
                  <h2 className="font-display text-3xl leading-snug sm:text-4xl lg:text-5xl">{s.title}</h2>
                  <p className="max-w-md leading-7 text-white/80">{s.text}</p>
                  <Link href={s.href} className="btn btn-accent mt-2">{s.cta}</Link>
                </div>
                <div className="relative order-1 mx-auto h-[260px] w-[208px] sm:order-2 sm:h-[460px] sm:w-[368px] lg:h-[500px] lg:w-[400px]">
                  <Image src={s.image} alt={s.title} fill sizes="(max-width:640px) 208px, 400px" priority={k === 0} className="rounded-3xl object-cover shadow-2xl ring-1 ring-white/20" />
                </div>
              </div>
            </div>
          ))}
        </div>

        <button onClick={() => go(i - 1)} aria-label="السابق" className="absolute top-1/2 right-3 hidden h-11 w-11 -translate-y-1/2 place-items-center rounded-full bg-white/85 text-brand shadow transition hover:bg-white sm:grid">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M9 6l6 6-6 6" /></svg>
        </button>
        <button onClick={() => go(i + 1)} aria-label="التالي" className="absolute top-1/2 left-3 hidden h-11 w-11 -translate-y-1/2 place-items-center rounded-full bg-white/85 text-brand shadow transition hover:bg-white sm:grid">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M15 6l-6 6 6 6" /></svg>
        </button>

        <div className="absolute inset-x-0 bottom-4 flex justify-center gap-2">
          {slides.map((_, k) => (
            <button key={k} onClick={() => go(k)} aria-label={`سلايد ${k + 1}`} className="grid h-6 place-items-center">
              <span className={`block h-1.5 rounded-full transition-all ${k === i ? "w-8 bg-white" : "w-3 bg-white/45"}`} />
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
