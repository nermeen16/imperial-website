import Image from "next/image";
import Link from "next/link";
import { getProduct } from "@/lib/data";
import { dealers, governorates } from "@/lib/dealers";
import { WhatsAppIcon } from "../Icons";
import Logo from "../Logo";
import NavMenu from "./NavMenu";

const dolly = getProduct("dolly");
const brandQuilt = getProduct("natalia-brand-quilt");

export default function Hero() {
  return (
    <section className="px-3 pt-3 sm:px-5">
      <div className="hero-gold relative mx-auto max-w-[1400px] overflow-hidden rounded-[2rem] sm:rounded-[2.5rem]">
        <div className="grid-faint pointer-events-none absolute inset-0" />

        {/* top bar */}
        <div className="relative flex items-center justify-between px-5 pt-5 sm:px-8 sm:pt-6">
          <Logo white className="h-5 w-auto sm:h-7" />
          <NavMenu light />
        </div>

        {/* copy */}
        <div className="relative px-5 pt-10 text-center sm:pt-14">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/35 bg-white/15 py-1 ps-1 pe-3 text-xs font-bold backdrop-blur">
            <span className="rounded-full bg-white px-2 py-0.5 text-[11px] text-brand">2027</span>
            كولكشن ناتاليا للشتا وامبريال للصيف
          </span>
          <h1 className="mx-auto mt-6 max-w-3xl font-display text-[2rem] leading-[1.35] drop-shadow-sm sm:text-5xl sm:leading-[1.3] lg:text-[3.6rem]">
            جهاز عروستك كامل.. بفخامة
            <span className="mx-2 inline-flex translate-y-1 items-center rounded-full bg-white/20 px-3 py-1.5 align-middle ring-1 ring-white/40 sm:px-4 sm:py-2">
              <Image src="/brand/imperial-logo-white.png" alt="امبريال" width={1378} height={184} className="h-5 w-auto sm:h-8" />
            </span>
          </h1>
          <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-white/85 sm:text-base">
            دفايات ولحافات ومفارش وملايات العروسة. اختاري الموديل واللون، واطلبي على الواتساب، واستلمي من أقرب تاجر ليكي.
          </p>

          {/* dealer picker */}
          <form action="/where-to-buy" className="mx-auto mt-7 flex max-w-md items-center gap-2 rounded-full border border-white/40 bg-white/15 p-1.5 backdrop-blur">
            <label htmlFor="hero-gov" className="sr-only">محافظتك</label>
            <select id="hero-gov" name="gov" defaultValue="" className="min-w-0 flex-1 appearance-none bg-transparent px-4 text-sm font-medium text-white outline-none">
              <option value="" className="text-ink">اختاري محافظتك…</option>
              {governorates.map((g) => <option key={g.name} value={g.name} className="text-ink">{g.name}</option>)}
            </select>
            <button className="btn btn-dark shrink-0 !py-2 !ps-2 !pe-4 text-sm">
              <span className="grid h-7 w-7 place-items-center rounded-full bg-white/15">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" aria-hidden><path d="M12 21s-7-6.1-7-11.5A7 7 0 0 1 19 9.5C19 14.9 12 21 12 21z" /><circle cx="12" cy="9.5" r="2.5" /></svg>
              </span>
              أقرب تاجر
            </button>
          </form>
        </div>

        {/* floating cards, cut by the bottom edge like a peek */}
        <div className="relative mx-auto mt-12 grid h-[250px] max-w-5xl grid-cols-1 gap-5 px-6 sm:mt-14 sm:h-[300px] md:grid-cols-[1fr_1.2fr_1fr] md:px-8">
          {/* right column */}
          <div className="hidden translate-y-14 flex-col gap-3 md:flex">
            <div className="glass-card flex items-center gap-3 p-3">
              <span className="bg-gold grid h-9 w-9 place-items-center rounded-full text-white">✦</span>
              <div className="flex-1 text-sm font-bold">كولكشن ناتاليا</div>
              <span className="rounded-full bg-emerald-50 px-2.5 py-1 text-[11px] font-bold text-emerald-700">جديد</span>
            </div>
            <Link href={`/products/${dolly?.slug}`} className="glass-card block p-4 transition hover:-translate-y-1">
              <p className="text-xs text-black/45">{dolly?.name}</p>
              <p className="mt-1 font-display text-2xl text-brand">{dolly?.colors.length} ألوان</p>
              <div className="mt-3 flex gap-1.5">
                {dolly?.colors.map((c) => <span key={c.name} title={c.name} className="h-6 w-6 rounded-full ring-2 ring-white" style={{ background: c.hex }} />)}
              </div>
              <div className="mt-4 flex justify-between border-t border-black/5 pt-3 text-xs text-black/50">
                <span>قطيفة بنقشة بارزة</span><span className="font-bold text-accent">شتوي</span>
              </div>
            </Link>
          </div>

          {/* center card */}
          <Link href="/products/mahy" className="glass-card mx-auto block w-full max-w-sm p-3 transition hover:-translate-y-1 md:max-w-none">
            <div className="flex items-center gap-3 px-1 pb-3">
              <span className="relative h-10 w-10 overflow-hidden rounded-full ring-2 ring-accent-light">
                <Image src="/products/mahy/rose.webp" alt="" fill sizes="40px" className="object-cover" />
              </span>
              <div className="flex-1">
                <p className="text-[11px] text-black/45">موديل الموسم</p>
                <p className="text-sm font-bold">ماهي · تطريز تركي</p>
              </div>
              <span className="rounded-full bg-accent-light px-2.5 py-1 text-[11px] font-bold text-brand">240×260</span>
            </div>
            <div className="relative aspect-[4/3] overflow-hidden rounded-2xl">
              <Image src="/products/mahy/rose.webp" alt="مفرش ماهي روز" fill sizes="(max-width:768px) 90vw, 420px" priority className="object-cover object-[50%_45%]" />
            </div>
            <div className="mt-3 flex items-center justify-between px-1">
              <span className="text-xs text-black/45">طقم 4 قطع</span>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#25d366] px-3 py-1.5 text-xs font-bold text-white"><WhatsAppIcon size={14} /> اطلبي على واتساب</span>
            </div>
          </Link>

          {/* left column */}
          <div className="hidden translate-y-8 flex-col gap-3 md:flex">
            <div className="glass-card flex items-center gap-3 p-3">
              <span className="grid h-9 w-9 place-items-center rounded-full bg-[#25d366] text-white"><WhatsAppIcon size={18} /></span>
              <div className="min-w-0 flex-1">
                <p className="text-[11px] text-black/45">طلب على واتساب</p>
                <p className="truncate text-sm font-bold">«عايزة لحاف براند موف»</p>
              </div>
            </div>
            <Link href={`/products/${brandQuilt?.slug}`} className="glass-card block p-4 transition hover:-translate-y-1">
              <p className="text-xs text-black/45">{brandQuilt?.name}</p>
              <div className="mt-3 grid grid-cols-5 gap-1.5">
                {brandQuilt?.colors.map((c) => (
                  <span key={c.name} className="relative aspect-square overflow-hidden rounded-lg">
                    <Image src={c.images[0]} alt={c.name} fill sizes="48px" className="object-cover" />
                  </span>
                ))}
              </div>
              <div className="mt-4 flex justify-between border-t border-black/5 pt-3 text-xs text-black/50">
                <span>متاح عند</span><span className="font-bold text-accent">{dealers.length} تاجر</span>
              </div>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
