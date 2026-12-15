import Link from "next/link";
import Logo from "./Logo";
import { categories, lines } from "@/lib/data";
import { navLinks, site, whatsappLink } from "@/lib/site";
import { FacebookIcon, InstagramIcon, WhatsAppIcon } from "./Icons";

export default function Footer() {
  return (
    <footer className="bg-gold-deep text-white/85 mt-6 sm:mt-14">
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
            <li><a href={`tel:${site.phone.replace(/\s/g, "")}`} dir="ltr" className="hover:text-white hover:underline">{site.phone}</a></li>
            {site.email && <li><a href={`mailto:${site.email}`} className="hover:text-white hover:underline">{site.email}</a></li>}
            <li><a href={site.mapUrl} target="_blank" rel="noreferrer" className="leading-6 hover:text-white hover:underline">{site.address}</a></li>
          </ul>
          <div className="mt-5 flex gap-3">
            {[
              { href: whatsappLink(`أهلًا ${site.name}`), label: "واتساب", icon: <WhatsAppIcon size={18} /> },
              { href: site.social.facebook, label: "فيسبوك", icon: <FacebookIcon /> },
              { href: site.social.instagram, label: "إنستجرام", icon: <InstagramIcon /> },
            ].map((s) => (
              <a key={s.label} href={s.href} aria-label={s.label} title={s.label} className="grid h-10 w-10 place-items-center rounded-full border border-white/25 transition hover:bg-white hover:text-brand" target="_blank" rel="noreferrer">
                {s.icon}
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
