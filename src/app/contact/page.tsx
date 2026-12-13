import { Suspense } from "react";
import type { Metadata } from "next";
import CustomForm from "./CustomForm";
import { PhoneIcon, PinIcon, WhatsAppIcon, FacebookIcon, InstagramIcon } from "@/components/Icons";
import { site, whatsappLink } from "@/lib/site";

export const metadata: Metadata = { title: "تصميم خاص وتواصل" };

export default function ContactPage() {
  return (
    <>
      {/* هيدر الصفحة: الكلام فوق الصورة — صورة للديسكتوب وصورة للموبايل */}
      <section className="relative flex min-h-[520px] items-end overflow-hidden md:min-h-[320px] md:items-center">
        <picture>
          <source media="(min-width: 768px)" srcSet="/banners/contact-desktop.webp" />
          <img src="/banners/contact-mobile.webp" alt="عروسة امبريال وجهازها" className="absolute inset-0 h-full w-full object-cover object-[22%_center] md:object-center" />
        </picture>
        <div className="absolute inset-0 bg-gradient-to-t from-[#3a2706]/90 via-[#3a2706]/45 to-transparent md:bg-gradient-to-l md:from-[#3a2706]/85 md:via-[#3a2706]/45 md:to-transparent" />
        <div className="container-x relative py-10 text-white md:py-12">
          <p className="font-bold tracking-wide text-accent-light">تواصلي معانا</p>
          <h1 className="mt-1 font-display text-3xl leading-snug drop-shadow sm:text-4xl">عايزة موديل خاص بيكي؟</h1>
          <p className="mt-3 max-w-xl leading-7 text-white/90 drop-shadow">
            ابعتيلنا صورة الموديل اللي في بالك واسم التاجر اللي عرفتينا من عنده. هنجهز الموديل وخلال أيام هنبلغ التاجر
            بالسعر والميعاد، وهو هيتواصل معاكي على طول.
          </p>
        </div>
      </section>

      <section className="container-x grid gap-10 py-12 lg:grid-cols-[1fr_340px]">
        <div id="custom" className="scroll-mt-32 rounded-3xl bg-white p-6 shadow-sm ring-1 ring-black/5 sm:p-10">
          <h2 className="font-display text-2xl text-brand">فورم طلب تصميم خاص</h2>
          <p className="mb-8 mt-1 text-sm text-black/55">الحقول اللي عليها * مطلوبة</p>
          <Suspense>
            <CustomForm />
          </Suspense>
        </div>

        <aside className="space-y-5">
          <div className="rounded-3xl bg-gold-deep p-7">
            <h3 className="font-display text-xl">إزاي بيمشي الطلب؟</h3>
            <ol className="mt-4 space-y-4 text-sm leading-6 text-white/80">
              {[
                "بتبعتي الطلب على واتساب ومعاه صورة الموديل.",
                "فريق امبريال بيراجع الطلب ويجهز الموديل.",
                "بنبلغ التاجر بالسعر وميعاد التسليم.",
                "التاجر بيتواصل معاكي وتستلمي منه.",
              ].map((s, i) => (
                <li key={i} className="flex gap-3">
                  <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-white text-brand text-xs font-bold">{i + 1}</span>
                  {s}
                </li>
              ))}
            </ol>
          </div>
          <div className="space-y-4 rounded-3xl bg-cream p-7 text-sm">
            <h3 className="font-display text-xl text-brand">بيانات التواصل</h3>
            <a href={whatsappLink(`أهلًا ${site.name}`)} target="_blank" rel="noreferrer" className="flex items-center gap-3 hover:text-accent">
              <WhatsAppIcon /> واتساب
            </a>
            <a href={`tel:${site.phone.replace(/\s/g, "")}`} className="flex items-center gap-3 hover:text-accent">
              <PhoneIcon /> <span dir="ltr">{site.phone}</span>
            </a>
            <a href={site.mapUrl} target="_blank" rel="noreferrer" className="flex items-start gap-3 leading-6 hover:text-accent"><span className="mt-0.5 shrink-0"><PinIcon /></span> {site.address}</a>
            {site.email && <a href={`mailto:${site.email}`} className="flex items-center gap-3 hover:text-accent">✉ {site.email}</a>}
            <a href={site.social.facebook} target="_blank" rel="noreferrer" className="flex items-center gap-3 hover:text-accent"><FacebookIcon /> فيسبوك: Imperial Bed</a>
            <a href={site.social.instagram} target="_blank" rel="noreferrer" className="flex items-center gap-3 hover:text-accent"><InstagramIcon /> إنستجرام: imperial.eg1</a>
          </div>
        </aside>
      </section>
    </>
  );
}
