"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import Logo from "./Logo";
import { navLinks } from "@/lib/site";


export default function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 10);
    on();
    window.addEventListener("scroll", on);
    return () => window.removeEventListener("scroll", on);
  }, []);

  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));

  return (
    <header className={`sticky top-0 z-40 bg-white/95 backdrop-blur transition-shadow ${scrolled ? "shadow-md" : ""}`}>
      <div className="bg-gold-deep marquee overflow-hidden py-2 text-xs sm:text-[13px]">
        <div className="marquee-track flex w-max">
          {[0, 1].map((copy) => (
            <div key={copy} className="flex shrink-0" aria-hidden={copy === 1}>
              {[0, 1, 2, 3].map((i) => (
                <span key={i} className="flex items-center whitespace-nowrap px-8">
                  كولكشن 2027 وصل: ناتاليا للشتا وامبريال للصيف —&nbsp;
                  <Link href="/where-to-buy" tabIndex={copy === 1 ? -1 : undefined} className="font-bold underline underline-offset-2">اعرفي أقرب تاجر ليكي</Link>
                  <span className="mr-16 text-accent-light">✦</span>
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
      <div className="container-x flex h-14 items-center justify-between gap-4 py-2 sm:h-18 sm:py-3">
        <Logo className="h-5 w-auto sm:h-7 xl:h-8" />
        <nav className="hidden xl:flex items-center gap-4 2xl:gap-6 text-[14.5px] whitespace-nowrap">
          {navLinks.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className={`relative py-1 font-medium transition-colors hover:text-accent ${isActive(l.href) ? "text-accent" : "text-brand"}`}
            >
              {l.label}
              {isActive(l.href) && <span className="absolute -bottom-1 right-0 left-0 h-0.5 bg-accent rounded" />}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <Link href="/contact#custom" className="btn btn-accent hidden sm:inline-flex !py-2.5 text-sm whitespace-nowrap">
            اطلبي تصميمك الخاص
          </Link>
          <button
            className="xl:hidden rounded-lg p-2 text-brand"
            onClick={() => setOpen((v) => !v)}
            aria-label="القائمة"
            aria-expanded={open}
          >
            <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              {open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
            </svg>
          </button>
        </div>
      </div>
      {open && (
        <nav className="xl:hidden border-t border-black/5 bg-white">
          <div className="container-x flex flex-col py-3">
            {navLinks.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                className={`py-3 border-b border-black/5 last:border-0 font-medium ${isActive(l.href) ? "text-accent" : "text-brand"}`}
              >
                {l.label}
              </Link>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
}
