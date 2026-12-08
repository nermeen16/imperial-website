"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { navLinks, site, whatsappLink } from "@/lib/site";
import { FacebookIcon, InstagramIcon, WhatsAppIcon } from "../Icons";

// زرار «القائمة» اللي بيفتح لوحة الروابط (في الهيرو وفي الهيدر)
export default function NavMenu({ light = false }: { light?: boolean }) {
  const [open, setOpen] = useState(false);
  const path = usePathname();
  useEffect(() => setOpen(false), [path]);
  useEffect(() => {
    if (!open) return;
    const esc = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", esc);
    document.body.style.overflow = "hidden";
    return () => { document.removeEventListener("keydown", esc); document.body.style.overflow = ""; };
  }, [open]);
  const active = (h: string) => (h === "/" ? path === "/" : path.startsWith(h));

  return (
    <>
      <button
        onClick={() => setOpen(true)}
        aria-expanded={open}
        className={`flex items-center gap-2 rounded-full py-1.5 ps-1.5 pe-4 text-sm font-bold transition ${light ? "bg-white/15 text-white ring-1 ring-white/40 hover:bg-white/25" : "bg-[#2b1d08] text-white hover:bg-black"}`}
      >
        <span className={`grid h-7 w-7 place-items-center rounded-full ${light ? "bg-white text-brand" : "bg-white/15"}`}>
          <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden><rect x="3" y="3" width="7.5" height="7.5" rx="2" /><rect x="13.5" y="3" width="7.5" height="7.5" rx="2" /><rect x="3" y="13.5" width="7.5" height="7.5" rx="2" /><rect x="13.5" y="13.5" width="7.5" height="7.5" rx="2" /></svg>
        </span>
        القائمة
      </button>

      {open && (
        <div className="fixed inset-0 z-[60]" role="dialog" aria-modal="true" aria-label="القائمة">
          <button className="absolute inset-0 bg-[#2b1d08]/40 backdrop-blur-sm" style={{ animation: "fade .2s" }} onClick={() => setOpen(false)} aria-label="إغلاق" />
          <div className="absolute inset-x-3 top-3 mx-auto max-w-md rounded-[1.75rem] bg-white p-3 text-ink shadow-2xl sm:inset-x-auto sm:left-5 sm:w-[380px]" style={{ animation: "fade .2s" }}>
            <div className="flex items-center justify-between px-3 pt-1 pb-2">
              <span className="font-display text-lg text-brand">امبريال</span>
              <button onClick={() => setOpen(false)} className="grid h-9 w-9 place-items-center rounded-full bg-cream text-brand" aria-label="إغلاق">✕</button>
            </div>
            <nav className="grid">
              {navLinks.map((l) => (
                <Link key={l.href} href={l.href} className={`flex items-center justify-between rounded-2xl px-4 py-3 font-bold transition ${active(l.href) ? "bg-accent-light text-brand" : "hover:bg-cream"}`}>
                  {l.label}
                  <span className="text-accent">←</span>
                </Link>
              ))}
            </nav>
            <div className="mt-2 flex items-center gap-2 border-t border-black/5 px-2 pt-3">
              <a href={whatsappLink(`أهلًا ${site.name}`)} target="_blank" rel="noreferrer" className="btn btn-whatsapp flex-1 !py-2.5 text-sm"><WhatsAppIcon size={18} /> كلمينا واتساب</a>
              <a href={site.social.facebook} target="_blank" rel="noreferrer" aria-label="فيسبوك" className="grid h-10 w-10 place-items-center rounded-full bg-[#2b1d08] text-white"><FacebookIcon /></a>
              <a href={site.social.instagram} target="_blank" rel="noreferrer" aria-label="إنستجرام" className="grid h-10 w-10 place-items-center rounded-full bg-[#2b1d08] text-white"><InstagramIcon /></a>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
