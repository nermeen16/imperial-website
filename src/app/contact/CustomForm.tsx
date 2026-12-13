"use client";

import Link from "next/link";
import { useState } from "react";
import { useSearchParams } from "next/navigation";
import { WhatsAppIcon } from "@/components/Icons";
import { allGovernorates, categories } from "@/lib/data";
import { dealers, governorates } from "@/lib/dealers";
import { site, whatsappLink } from "@/lib/site";

// المرحلة الأولى: الطلب بيتبعت على واتساب امبريال برسالة جاهزة، والصور بتتبعت في نفس الشات.
// (بعدين: API + قاعدة بيانات + رفع الصور — شوفي src/lib/requests.ts)

export default function CustomForm() {
  const params = useSearchParams();
  const [dealer, setDealer] = useState("");
  const [status, setStatus] = useState<"idle" | "done">("idle");
  const [error, setError] = useState("");
  const [ref, setRef] = useState("");
  const [waUrl, setWaUrl] = useState("");

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError("");
    const fd = new FormData(e.currentTarget);
    const get = (k: string) => String(fd.get(k) ?? "").trim();
    const phone = get("phone").replace(/\s/g, "");
    if (!/^01[0125]\d{8}$/.test(phone)) return setError("رقم الموبايل غير صحيح (مثال: 01012345678).");
    const dealerName = dealer === "other" ? get("dealerOther") : dealer;
    if (!dealerName) return setError("من فضلك اكتبي اسم التاجر.");

    const refNo = "IMP-" + Date.now().toString().slice(-6);
    const msg = [
      `أهلًا ${site.name}، عايزة أطلب تصميم خاص:`,
      `• رقم الطلب: ${refNo}`,
      `• الاسم: ${get("name")}`,
      `• الموبايل: ${phone}`,
      `• المحافظة: ${get("governorate")}`,
      `• نوع المنتج: ${get("category")}`,
      `• الموديل: ${get("model")}`,
      get("color") ? `• اللون: ${get("color")}` : null,
      get("size") ? `• المقاس: ${get("size")}` : null,
      `• التاجر: ${dealerName}`,
      get("notes") ? `• ملاحظات: ${get("notes")}` : null,
      "",
      "📷 هبعتلكم صورة الموديل هنا في الشات.",
    ].filter((x) => x !== null).join("\n");
    const url = whatsappLink(msg);
    setRef(refNo);
    setWaUrl(url);
    setStatus("done");
    window.open(url, "_blank");
    setTimeout(() => document.getElementById("custom")?.scrollIntoView({ behavior: "smooth", block: "start" }), 50);
  };

  if (status === "done") {
    return (
      <div className="py-10 text-center">
        <div className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-green-100 text-3xl text-green-600">✓</div>
        <h3 className="mt-5 font-display text-2xl text-brand">فاضل خطوة واحدة!</h3>
        <p className="mt-2 text-black/60">رقم الطلب: <b dir="ltr">{ref}</b></p>
        <p className="mx-auto mt-3 max-w-md leading-7 text-black/60">
          اتفتحلك واتساب برسالة فيها كل بياناتك. دوسي <b>إرسال</b> في واتساب، وبعدها <b>ابعتي صورة الموديل</b> في نفس الشات.
          هنراجع الموديل ونبلغ التاجر بالسعر والميعاد خلال أيام، وهو هيتواصل معاكي.
        </p>
        <a href={waUrl} target="_blank" rel="noreferrer" className="btn btn-whatsapp mt-6 !px-8 !py-3.5"><WhatsAppIcon size={20} /> افتحي واتساب تاني</a>
        <div className="mt-4 flex justify-center gap-3">
          <Link href="/products" className="btn btn-primary">كملي تصفح المنتجات</Link>
          <button onClick={() => { setStatus("idle"); setDealer(""); }} className="btn btn-outline text-brand">طلب جديد</button>
        </div>
      </div>
    );
  }

  const label = "mb-2 block text-sm font-bold text-brand";

  return (
    <form onSubmit={onSubmit} className="grid gap-5 sm:grid-cols-2" noValidate={false}>
      <div>
        <label className={label} htmlFor="name">الاسم *</label>
        <input id="name" name="name" required className="field" placeholder="اسمك" />
      </div>
      <div>
        <label className={label} htmlFor="phone">رقم الموبايل (واتساب) *</label>
        <input id="phone" name="phone" required inputMode="tel" dir="ltr" className="field text-right" placeholder="01xxxxxxxxx" />
      </div>
      <div>
        <label className={label} htmlFor="governorate">المحافظة *</label>
        <select id="governorate" name="governorate" required className="field" defaultValue="">
          <option value="" disabled>اختاري المحافظة</option>
          {allGovernorates.map((g) => <option key={g}>{g}</option>)}
        </select>
      </div>
      <div>
        <label className={label} htmlFor="category">نوع المنتج *</label>
        <select id="category" name="category" required className="field" defaultValue="">
          <option value="" disabled>اختاري النوع</option>
          {categories.map((c) => <option key={c.slug}>{c.name}</option>)}
          <option>حاجة تانية</option>
        </select>
      </div>
      <div className="sm:col-span-2">
        <label className={label} htmlFor="model">الموديل المطلوب / وصفه *</label>
        <input id="model" name="model" required className="field" defaultValue={params.get("model") ?? ""} placeholder="مثلًا: موديل دولي بلون مختلف، أو وصف الموديل اللي في الصورة" />
      </div>
      <div>
        <label className={label} htmlFor="color">اللون المطلوب</label>
        <input id="color" name="color" className="field" placeholder="مثلًا: أوف وايت مع ذهبي" />
      </div>
      <div>
        <label className={label} htmlFor="size">المقاس</label>
        <input id="size" name="size" className="field" placeholder="مثلًا: 240 × 260 سم" />
      </div>

      <div className="sm:col-span-2 flex items-start gap-3 rounded-2xl border-2 border-dashed border-accent/50 bg-cream p-5">
        <span className="text-2xl">📷</span>
        <p className="text-sm leading-7 text-black/70">
          <b className="text-brand">صورة الموديل:</b> بعد ما تدوسي «ابعتي الطلب» هيفتحلك واتساب برسالة فيها بياناتك —
          ابعتيها، وبعدها ابعتي صورة الموديل (أو أكتر) في نفس الشات.
        </p>
      </div>

      <div className="sm:col-span-2">
        <label className={label} htmlFor="dealer">اسم التاجر اللي عرفتينا من عنده *</label>
        <select id="dealer" className="field" value={dealer} onChange={(e) => setDealer(e.target.value)} required>
          <option value="" disabled>اختاري التاجر</option>
          {governorates.map((g) => (
            <optgroup key={g.name} label={g.name}>
              {dealers
                .filter((d) => d.branches.some((x) => x.governorate === g.name))
                .map((d) => {
                  const cities = [...new Set(d.branches.filter((x) => x.governorate === g.name).map((x) => x.city))].join(" / ");
                  return <option key={`${g.name}-${d.id}`} value={`${d.name} — ${cities}`}>{d.name} — {cities}</option>;
                })}
            </optgroup>
          ))}
          <option value="other">تاجر تاني (اكتبي اسمه)</option>
        </select>
        {dealer === "other" && (
          <input name="dealerOther" className="field mt-3" placeholder="اسم التاجر ومكانه" required />
        )}
      </div>

      <div className="sm:col-span-2">
        <label className={label} htmlFor="notes">ملاحظات</label>
        <textarea id="notes" name="notes" rows={4} className="field" placeholder="أي تفاصيل تانية تحبي تقوليها…" />
      </div>

      {error && <p className="sm:col-span-2 rounded-xl bg-red-50 p-3 text-sm text-red-700">{error}</p>}

      <div className="sm:col-span-2">
        <button className="btn btn-whatsapp w-full !py-4 text-lg">
          <WhatsAppIcon size={22} /> ابعتي الطلب على واتساب
        </button>
      </div>
    </form>
  );
}
