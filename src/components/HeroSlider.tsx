"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import type { Slide } from "@/lib/data";

const INTERVAL = 5500;

export default function HeroSlider({ slides: all }: { slides: Slide[] }) {
  // سلايدات mobileOnly بتظهر على الموبايل بس
  const [mobile, setMobile] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(max-width: 767px)");
    const on = () => setMobile(mq.matches);
    on();
    mq.addEventListener("change", on);
    return () => mq.removeEventListener("change", on);
  }, []);
  const slides = all.filter((s) => !s.mobileOnly || mobile);
  const [i, setI] = useState(0);
  useEffect(() => setI(0), [mobile]);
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
    <section className="px-3 pt-3 sm:px-5 sm:pt-4">
      <div
        className="relative overflow-hidden rounded-[1.5rem] bg-[#3a2808] shadow-xl outline-none sm:rounded-[2rem]"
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
        <div className="relative h-[78svh] min-h-[520px] max-h-[860px]">
          {slides.map((s, k) => (
            <div
              key={s.image + k}
              className={`absolute inset-0 transition-opacity duration-1000 ${k === i ? "opacity-100" : "pointer-events-none opacity-0"}`}
              aria-hidden={k !== i}
            >
              {s.designed ? (
                <Link href={s.href} aria-label={s.title} tabIndex={k === i ? 0 : -1} className="absolute inset-0 block bg-white" style={s.bg ? { background: s.bg } : undefined}>
                  <Image src={s.image} alt={s.title} fill sizes="100vw" unoptimized className={`object-contain ${s.bg && s.imageDesktop ? "object-bottom" : s.bg ? "object-center" : "object-top"} ${s.imageDesktop ? "md:hidden" : ""}`} />
                  {s.imageDesktop && <Image src={s.imageDesktop} alt={s.title} fill sizes="100vw" unoptimized className={`hidden object-contain md:block ${s.bg ? "object-bottom" : ""}`} />}
                  {s.withButton && (<>
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent" />
                    <div className={`absolute inset-x-0 bottom-0 flex justify-center pb-16 transition-all duration-1000 sm:pb-20 ${k === i ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"}`}>
                      <span className="btn btn-accent !px-8 !py-3.5 text-lg">{s.cta}</span>
                    </div>
                  </>)}
                </Link>
              ) : (<>
              <Image
                src={s.image}
                alt={s.title}
                fill
                sizes="100vw"
                quality={85}
                priority={k === 0}
                style={{ objectPosition: s.focus ?? "50% 50%" }}
                className={`object-cover transition-transform duration-[7000ms] ease-out ${k === i ? "scale-105" : "scale-100"}`}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/25 to-black/10" />
              {/* الموبايل: الزرار بس — الكمبيوتر: الكلام كله */}
              <div className={`absolute inset-x-0 bottom-0 flex flex-col items-center px-6 pb-16 text-center text-white transition-all duration-1000 sm:pb-20 ${k === i ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"}`}>
                <p className="mb-3 rounded-full border border-white/40 bg-white/10 px-4 py-1 text-sm backdrop-blur max-md:hidden">{s.eyebrow}</p>
                <h2 className="max-w-4xl font-display text-4xl leading-tight drop-shadow-lg max-md:hidden sm:text-6xl lg:text-7xl">{s.title}</h2>
                <p className="mt-4 max-w-xl text-base leading-7 text-white/90 drop-shadow max-md:hidden sm:text-lg">{s.text}</p>
                <Link href={s.href} className="btn btn-accent mt-6 !px-8 !py-3.5 text-lg">{s.cta}</Link>
              </div>
              </>)}
            </div>
          ))}
        </div>

        <button onClick={() => go(i - 1)} aria-label="السابق" className="absolute top-1/2 right-5 hidden h-12 w-12 -translate-y-1/2 place-items-center rounded-full bg-white text-brand shadow-lg transition hover:scale-105 sm:grid">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M9 6l6 6-6 6" /></svg>
        </button>
        <button onClick={() => go(i + 1)} aria-label="التالي" className="absolute top-1/2 left-5 hidden h-12 w-12 -translate-y-1/2 place-items-center rounded-full bg-white text-brand shadow-lg transition hover:scale-105 sm:grid">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M15 6l-6 6 6 6" /></svg>
        </button>

        <div className="absolute inset-x-0 bottom-4 flex justify-center gap-2">
          {slides.map((_, k) => (
            <button key={k} onClick={() => go(k)} aria-label={`سلايد ${k + 1}`} className="grid h-6 place-items-center">
              <span className={`block h-1.5 rounded-full transition-all ${slides[i].designed && !slides[i].withButton ? (k === i ? "w-8 bg-brand" : "w-3 bg-brand/30") : k === i ? "w-8 bg-white" : "w-3 bg-white/45"}`} />
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
