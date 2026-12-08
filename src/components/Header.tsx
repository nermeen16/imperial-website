"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import Logo from "./Logo";
import NavMenu from "./v2/NavMenu";

// نسخة v2: شريط عائم على شكل كبسولة. في الرئيسية بيظهر بس بعد ما تنزلي تحت الهيرو
export default function Header() {
  const pathname = usePathname();
  const home = pathname === "/";
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > (home ? 560 : 10));
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, [home]);

  const hidden = home && !scrolled;

  return (
    <>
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

      <header
        className={`${home ? "fixed" : "sticky"} inset-x-0 top-0 z-40 px-3 pt-3 transition duration-300 sm:px-5 ${hidden ? "pointer-events-none -translate-y-4 opacity-0" : "opacity-100"}`}
        aria-hidden={hidden}
      >
        <div className="mx-auto flex max-w-[1240px] items-center justify-between gap-3 rounded-full border border-black/5 bg-white/90 py-2 ps-5 pe-2 shadow-[0_12px_30px_-18px_rgba(80,50,0,.45)] backdrop-blur-xl">
          <Logo className="h-5 w-auto sm:h-6" />
          <div className="flex items-center gap-2">
            <Link href="/where-to-buy" className="hidden rounded-full px-4 py-2 text-sm font-bold text-brand hover:bg-cream sm:block">أقرب تاجر</Link>
            <Link href="/design-room" className="hidden rounded-full px-4 py-2 text-sm font-bold text-brand hover:bg-cream md:block">صمّمي أوضتك</Link>
            <NavMenu />
          </div>
        </div>
      </header>
    </>
  );
}
