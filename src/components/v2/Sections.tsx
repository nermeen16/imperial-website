import Image from "next/image";
import Link from "next/link";
import { dealers, governorates } from "@/lib/dealers";
import { site, whatsappLink } from "@/lib/site";
import { WhatsAppIcon } from "../Icons";

export function SectionHead({ eyebrow, children, sub }: { eyebrow: string; children: React.ReactNode; sub?: string }) {
  return (
    <div className="mx-auto max-w-2xl text-center">
      <span className="pill-eyebrow">{eyebrow}</span>
      <h2 className="title-v2 mt-4">{children}</h2>
      {sub && <p className="mx-auto mt-3 max-w-xl text-sm leading-7 text-black/55">{sub}</p>}
    </div>
  );
}

/* ---------- 2. trusted by: dealers marquee ---------- */
export function TrustedBy() {
  const names = dealers.map((d) => d.name);
  return (
    <section className="pt-16 sm:pt-12">
      <h2 className="title-v2 px-5 text-center !text-2xl sm:!text-3xl">
        موجودين عند أكتر من <span className="gold-text">+{Math.floor(dealers.length / 10) * 10} تاجر</span> في {governorates.length} محافظة
      </h2>
      <div className="marquee relative mt-8 overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_12%,#000_88%,transparent)]">
        <div className="marquee-track flex w-max gap-3 [animation-duration:70s]">
          {[0, 1].map((copy) => (
            <div key={copy} className="flex shrink-0 gap-3" aria-hidden={copy === 1}>
              {names.map((n) => (
                <span key={n} className="flex items-center gap-2 whitespace-nowrap rounded-full border border-black/8 bg-white px-4 py-2 text-sm font-bold text-ink shadow-sm">
                  <span className="bg-gold h-2 w-2 rounded-full" />{n}
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
      <Link href="/where-to-buy" className="mx-auto mt-6 block w-fit text-sm font-bold text-accent hover:underline">شوفي كل التجار ←</Link>
    </section>
  );
}

/* ---------- 5. coverage: center card + floating governorate chips ---------- */
const chipSpots = [
  "md:top-2 md:right-[8%]", "md:top-2 md:left-[8%]",
  "md:top-[30%] md:right-0", "md:top-[30%] md:left-0",
  "md:top-[56%] md:right-[9%]", "md:top-[56%] md:left-[9%]",
  "md:bottom-2 md:right-[2%]", "md:bottom-2 md:left-[2%]",
];
export function Coverage() {
  const branches = dealers.reduce((n, d) => n + d.branches.length, 0);
  const top = governorates.slice(0, chipSpots.length);
  return (
    <section className="container-x py-12 sm:py-14">
      <SectionHead eyebrow="امبريال · قريبة منك" sub="تجار امبريال المعتمدين في المحافظات. اختاري محافظتك وكلّمي التاجر على طول بالتليفون أو الواتساب.">
        قريبة منك.. في <span className="gold-text">كل محافظة</span>
      </SectionHead>

      <div className="relative mt-12 md:h-[440px]">
        <div className="grid-soft pointer-events-none absolute inset-0" />
        {/* center stack */}
        <div className="relative z-10 mx-auto w-full max-w-xs md:absolute md:top-1/2 md:left-1/2 md:-translate-x-1/2 md:-translate-y-1/2">
          <div className="soft-card mx-4 flex items-center gap-3 p-3">
            <span className="bg-gold grid h-9 w-9 place-items-center rounded-full text-white">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" aria-hidden><path d="M12 21s-7-6.1-7-11.5A7 7 0 0 1 19 9.5C19 14.9 12 21 12 21z" /><circle cx="12" cy="9.5" r="2.5" /></svg>
            </span>
            <div className="flex-1">
              <p className="text-[11px] text-black/45">أقرب تاجر ليكي</p>
              <p className="text-sm font-bold">حددي موقعك وإحنا نرتّب</p>
            </div>
          </div>
          <div className="soft-card mt-3 p-5">
            <p className="text-xs text-black/45">تجار امبريال المعتمدين</p>
            <p className="mt-1 font-display text-4xl text-brand">{dealers.length} <span className="text-lg">تاجر</span></p>
            <div className="mt-4 grid grid-cols-2 gap-2 text-xs">
              <div className="rounded-xl bg-cream p-3"><b className="block text-base text-brand">{branches}</b>فرع</div>
              <div className="rounded-xl bg-cream p-3"><b className="block text-base text-brand">{governorates.length}</b>محافظة</div>
            </div>
            <Link href="/where-to-buy" className="btn btn-dark mt-4 w-full !py-2.5 text-sm">اعرفي أقرب تاجر</Link>
          </div>
        </div>

        {/* governorate chips */}
        <div className="relative mt-8 flex flex-wrap justify-center gap-2.5 md:static md:mt-0">
          {top.map((g, i) => (
            <Link key={g.name} href={`/where-to-buy?gov=${encodeURIComponent(g.name)}`} className={`flex items-center gap-2 rounded-full bg-white py-1.5 ps-1.5 pe-3.5 text-sm font-bold shadow-[0_10px_24px_-14px_rgba(80,50,0,.5)] ring-1 ring-black/5 transition hover:-translate-y-0.5 md:absolute ${chipSpots[i]}`}>
              <span className="bg-gold grid h-7 w-7 place-items-center rounded-full text-white">
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" aria-hidden><path d="M12 21s-7-6.1-7-11.5A7 7 0 0 1 19 9.5C19 14.9 12 21 12 21z" /><circle cx="12" cy="9.5" r="2.5" /></svg>
              </span>
              {g.name}
              <span className={`rounded-full px-2 py-0.5 text-[11px] ${i % 3 === 1 ? "bg-amber-50 text-amber-700" : "bg-emerald-50 text-emerald-700"}`}>{g.count} تاجر</span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- 6. order in minutes ---------- */
const steps = ["اختاري الموديل", "حددي اللون والمقاس", "ابعتي على الواتساب", "استلمي من تاجرك"];
export function OrderFast() {
  const msg = `أهلًا ${site.name}، عايزة أطلب دفاية دوللي (DOLLY) — اللون: لافندر`;
  return (
    <section className="container-x grid items-center gap-10 py-12 lg:grid-cols-2 lg:gap-12 lg:py-14">
      <div>
        <span className="pill-eyebrow">امبريال · طلب سريع</span>
        <h2 className="title-v2 mt-4">اطلبي موديلك<br />في <span className="gold-text">دقايق</span></h2>
        <p className="mt-4 max-w-md text-sm leading-7 text-black/55">
          من غير تسجيل ولا دفع على الموقع. زرار واحد بيبعتلنا اسم الموديل واللون والمقاس على الواتساب، ونوصلك بأقرب تاجر ليكي تشوفي وتستلمي منه.
        </p>
        <div className="mt-10 flex flex-wrap gap-2.5">
          {steps.map((s, i) => (
            <span key={s} className="flex items-center gap-2 rounded-full border border-black/8 bg-white py-1.5 ps-1.5 pe-3.5 text-sm font-bold shadow-sm">
              <span className="bg-gold grid h-6 w-6 place-items-center rounded-full text-xs text-white">{i + 1}</span>{s}
            </span>
          ))}
        </div>
      </div>

      <div className="relative mx-auto w-full max-w-sm">
        <div className="soft-card p-4">
          <div className="flex items-center gap-3">
            <span className="grid h-10 w-10 place-items-center rounded-full bg-[#25d366] text-white"><WhatsAppIcon /></span>
            <div className="flex-1">
              <p className="text-[11px] text-black/45">رسالة لامبريال</p>
              <p className="text-sm font-bold">طلب جديد</p>
            </div>
            <span className="text-[11px] text-black/40">دلوقتي</span>
          </div>
          <div className="mt-4 overflow-hidden rounded-2xl bg-[#e9fbe5] p-2">
            <div className="relative aspect-[16/10] overflow-hidden rounded-xl">
              <Image src="/products/dolly/lavender.webp" alt="دفاية دوللي لافندر" fill sizes="380px" className="object-cover object-[60%_40%]" />
            </div>
            <p className="px-2 pt-2 pb-1 text-sm leading-7">{msg}</p>
            <p className="px-2 text-left text-[10px] text-black/40">✓✓</p>
          </div>
          <div className="mt-4 flex items-center justify-between rounded-xl border border-black/5 px-3 py-2.5 text-xs">
            <span className="text-black/45">الموديل</span><span className="font-bold">دفاية دوللي · لافندر</span>
          </div>
        </div>
        <div className="soft-card mx-6 -mt-3 flex items-center gap-3 p-3 sm:mx-10">
          <span className="grid h-8 w-8 place-items-center rounded-full bg-emerald-500 text-white">✓</span>
          <span className="text-sm font-bold">اتبعت! وتاجرك هيكلمك قريب</span>
        </div>
        <a href={whatsappLink(`أهلًا ${site.name}، عايزة أستفسر عن موديلات 2027`)} target="_blank" rel="noreferrer" className="btn btn-whatsapp mx-auto mt-6 flex w-fit"><WhatsAppIcon /> جربي دلوقتي</a>
      </div>
    </section>
  );
}

/* ---------- 8. CTA banner ---------- */
export function CtaBanner() {
  return (
    <section className="px-3 pt-8 sm:px-5">
      <div className="hero-gold relative mx-auto max-w-[1400px] overflow-hidden rounded-[2rem] px-5 py-16 text-center sm:rounded-[2.5rem] sm:py-12">
        <div className="grid-faint pointer-events-none absolute inset-0" />
        <div className="relative">
          <h2 className="font-display text-3xl leading-snug sm:text-5xl">جهّزي أوضتك كاملة<br />في 4 خطوات بس</h2>
          <p className="mx-auto mt-4 max-w-md text-sm text-white/85">اختاري اللحاف والملاية والمخدات، شوفيهم على السرير 3D، وابعتي التشكيلة كلها مرة واحدة.</p>
          <div className="mx-auto mt-8 flex max-w-md items-center justify-between gap-2 rounded-full border border-white/40 bg-white/15 p-1.5 ps-5 backdrop-blur">
            <span className="text-sm font-medium text-white/90">صمّمي أوضتك 3D</span>
            <Link href="/design-room" className="btn btn-dark !py-2 !ps-2 !pe-4 text-sm">
              <span className="grid h-7 w-7 place-items-center rounded-full bg-white/15">▸</span> ابدئي التصميم
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
