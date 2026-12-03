"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { site, whatsappLink } from "@/lib/site";
import { WhatsAppIcon } from "./Icons";

const I = {
  home: <path d="M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6h-6v6H4a1 1 0 0 1-1-1z" />,
  shop: <><path d="M4 7h16l-1.2 12.2a2 2 0 0 1-2 1.8H7.2a2 2 0 0 1-2-1.8z" /><path d="M9 7V6a3 3 0 0 1 6 0v1" /></>,
  pin: <><path d="M12 21s-7-6.1-7-11.5A7 7 0 0 1 19 9.5C19 14.9 12 21 12 21z" /><circle cx="12" cy="9.5" r="2.5" /></>,
  pen: <><path d="M4 20h4L19 9l-4-4L4 16z" /><path d="m13.5 6.5 4 4" /></>,
};

const tabs = [
  { href: "/", label: "الرئيسية", icon: I.home },
  { href: "/products", label: "المنتجات", icon: I.shop },
  { href: "wa", label: "واتساب", icon: null },
  { href: "/where-to-buy", label: "أقرب تاجر", icon: I.pin },
  { href: "/contact", label: "تصميم خاص", icon: I.pen },
];

// شريط تنقل تحت على الموبايل (زي تطبيقات الآيفون)
export default function MobileTabBar() {
  const path = usePathname();
  const active = (h: string) => (h === "/" ? path === "/" : path.startsWith(h));
  return (
    <nav
      className="fixed inset-x-0 bottom-0 z-50 border-t border-black/5 bg-white/85 backdrop-blur-xl xl:hidden"
      style={{ paddingBottom: "env(safe-area-inset-bottom)" }}
      aria-label="تنقل سريع"
    >
      <ul className="mx-auto grid h-16 max-w-md grid-cols-5 items-end px-2">
        {tabs.map((t) =>
          t.href === "wa" ? (
            <li key={t.href} className="flex justify-center">
              <a
                href={whatsappLink(`أهلًا ${site.name}، عايزة أستفسر عن منتجاتكم`)}
                target="_blank"
                rel="noreferrer"
                className="-mt-6 mb-1 flex flex-col items-center gap-1 text-[11px] font-bold text-[#1a9e4b]"
              >
                <span className="grid h-14 w-14 place-items-center rounded-full bg-[#25d366] text-white shadow-lg ring-4 ring-white">
                  <WhatsAppIcon size={28} />
                </span>
                {t.label}
              </a>
            </li>
          ) : (
            <li key={t.href}>
              <Link href={t.href} className={`flex flex-col items-center gap-1 pb-2 text-[11px] font-bold transition ${active(t.href) ? "text-accent" : "text-black/45"}`}>
                <span className={`grid h-8 w-12 place-items-center rounded-full transition ${active(t.href) ? "bg-accent-light" : ""}`}>
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" strokeLinecap="round">{t.icon}</svg>
                </span>
                {t.label}
              </Link>
            </li>
          )
        )}
      </ul>
    </nav>
  );
}
