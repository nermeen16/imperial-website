import Link from "next/link";
import Logo from "./Logo";
import { categories, lines } from "@/lib/data";
import { navLinks, site } from "@/lib/site";

export default function Footer() {
  return (
    <footer className="bg-gold-deep text-white/85 mt-24">
      <div className="container-x grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-4">
        <div className="space-y-4">
          <Logo className="h-9 w-auto" white />
          <p className="text-sm leading-7">{site.description}</p>
        </div>
        <div>
          <h3 className="mb-4 font-bold text-white">الكولكشنز</h3>
          <ul className="mb-6 space-y-2 text-sm">
            {lines.map((l) => (
              <li key={l.slug}><Link href={`/collections/${l.slug}`} className="hover:text-white hover:underline">{l.name} — {l.season}</Link></li>
            ))}
          </ul>
          <h3 className="mb-4 font-bold text-white">الأقسام</h3>
          <ul className="space-y-2 text-sm">
            {categories.map((c) => (
              <li key={c.slug}>
                <Link href={`/products?category=${c.slug}`} className="hover:text-white hover:underline">{c.name}</Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h3 className="mb-4 font-bold text-white">روابط</h3>
          <ul className="space-y-2 text-sm">
            {navLinks.map((l) => (
              <li key={l.href}><Link href={l.href} className="hover:text-white hover:underline">{l.label}</Link></li>
            ))}
          </ul>
        </div>
        <div>
          <h3 className="mb-4 font-bold text-white">تواصل معانا</h3>
          <ul className="space-y-2 text-sm">
            <li dir="ltr" className="text-right">{site.phone}</li>
            <li>{site.email}</li>
            <li>{site.address}</li>
          </ul>
          <div className="mt-5 flex gap-3">
            {Object.entries(site.social).map(([k, href]) => (
              <a key={k} href={href} className="rounded-full border border-white/20 px-3 py-1 text-xs capitalize hover:bg-white hover:text-brand" target="_blank" rel="noreferrer">
                {k}
              </a>
            ))}
          </div>
        </div>
      </div>
      <div className="border-t border-white/15 py-5 text-center text-xs text-white/70">
        © {new Date().getFullYear()} Imperial · since 1983 — جميع الحقوق محفوظة
      </div>
    </footer>
  );
}
