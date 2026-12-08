import Link from "next/link";
import Logo from "./Logo";
import { categories, lines } from "@/lib/data";
import { navLinks, site, whatsappLink } from "@/lib/site";
import { FacebookIcon, InstagramIcon, WhatsAppIcon } from "./Icons";

// فوتر نسخة v2: أبيض، أعمدة روابط، أيقونات سوشيال غامقة، وشريط سفلي على شكل كبسولة
export default function Footer() {
  const social = [
    { href: whatsappLink(`أهلًا ${site.name}`), label: "واتساب", icon: <WhatsAppIcon size={17} /> },
    { href: site.social.facebook, label: "فيسبوك", icon: <FacebookIcon size={17} /> },
    { href: site.social.instagram, label: "إنستجرام", icon: <InstagramIcon size={17} /> },
  ];
  const head = "mb-4 text-sm font-bold text-ink";
  const link = "text-sm text-black/55 hover:text-brand";

  return (
    <footer className="mt-16 sm:mt-20">
      <div className="container-x grid gap-10 py-12 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
        <div className="flex flex-col justify-between gap-8">
          <p className="max-w-xs text-sm leading-7 text-black/55">{site.description}</p>
          <Logo className="h-8 w-auto" />
        </div>
        <div>
          <h3 className={head}>الكولكشنز</h3>
          <ul className="mb-6 space-y-2.5">
            {lines.map((l) => <li key={l.slug}><Link href={`/collections/${l.slug}`} className={link}>{l.name} — {l.season}</Link></li>)}
          </ul>
          <h3 className={head}>الأقسام</h3>
          <ul className="grid grid-cols-2 gap-x-4 gap-y-2.5">
            {categories.map((c) => <li key={c.slug}><Link href={`/products?category=${c.slug}`} className={link}>{c.name}</Link></li>)}
          </ul>
        </div>
        <div>
          <h3 className={head}>روابط</h3>
          <ul className="space-y-2.5">
            {navLinks.map((l) => <li key={l.href}><Link href={l.href} className={link}>{l.label}</Link></li>)}
          </ul>
        </div>
        <div>
          <h3 className={head}>تواصل معانا</h3>
          <ul className="space-y-2.5">
            <li><a href={`tel:${site.phone.replace(/\s/g, "")}`} dir="ltr" className={link}>{site.phone}</a></li>
            {site.email && <li><a href={`mailto:${site.email}`} className={link}>{site.email}</a></li>}
            <li><a href={site.mapUrl} target="_blank" rel="noreferrer" className={`${link} leading-6`}>{site.address}</a></li>
          </ul>
          <div className="mt-6 flex gap-2.5">
            {social.map((s) => (
              <a key={s.label} href={s.href} aria-label={s.label} title={s.label} target="_blank" rel="noreferrer"
                className="grid h-10 w-10 place-items-center rounded-full bg-[#2b1d08] text-white ring-4 ring-[#2b1d08]/10 transition hover:bg-brand">
                {s.icon}
              </a>
            ))}
          </div>
        </div>
      </div>
      <div className="container-x pb-6">
        <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-black/8 px-5 py-3 text-xs text-black/45">
          <span>Imperial · since 1983</span>
          <span>© {new Date().getFullYear()} امبريال — جميع الحقوق محفوظة</span>
        </div>
      </div>
    </footer>
  );
}
