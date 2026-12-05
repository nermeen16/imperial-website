"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { useSearchParams } from "next/navigation";
import { allGovernorates, categories } from "@/lib/data";
import { dealers, governorates } from "@/lib/dealers";
import { submitCustomRequest } from "@/lib/requests";

const MAX_IMAGES = 4;
const MAX_MB = 8;

export default function CustomForm() {
  const params = useSearchParams();
  const [images, setImages] = useState<{ file: File; url: string }[]>([]);
  const [dealer, setDealer] = useState("");
  const [status, setStatus] = useState<"idle" | "sending" | "done">("idle");
  const [error, setError] = useState("");
  const [ref, setRef] = useState("");

  const imagesRef = useRef(images);
  imagesRef.current = images;
  useEffect(() => () => imagesRef.current.forEach((i) => URL.revokeObjectURL(i.url)), []);

  const addFiles = (files: FileList | null) => {
    if (!files) return;
    setError("");
    const next = [...images];
    for (const f of Array.from(files)) {
      if (!f.type.startsWith("image/")) { setError("لازم الملفات تكون صور."); continue; }
      if (f.size > MAX_MB * 1024 * 1024) { setError(`حجم الصورة لازم يكون أقل من ${MAX_MB} ميجا.`); continue; }
      if (next.length >= MAX_IMAGES) { setError(`أقصى عدد ${MAX_IMAGES} صور.`); break; }
      next.push({ file: f, url: URL.createObjectURL(f) });
    }
    setImages(next);
  };

  const removeImg = (i: number) => {
    URL.revokeObjectURL(images[i].url);
    setImages(images.filter((_, idx) => idx !== i));
  };

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError("");
    const fd = new FormData(e.currentTarget);
    const get = (k: string) => String(fd.get(k) ?? "").trim();
    const phone = get("phone").replace(/\s/g, "");
    if (!/^01[0125]\d{8}$/.test(phone)) return setError("رقم الموبايل غير صحيح (مثال: 01012345678).");
    if (!images.length) return setError("من فضلك ارفعي صورة واحدة على الأقل للموديل.");
    const dealerName = dealer === "other" ? get("dealerOther") : dealer;
    if (!dealerName) return setError("من فضلك اكتبي اسم التاجر.");

    setStatus("sending");
    const res = await submitCustomRequest({
      name: get("name"),
      phone,
      governorate: get("governorate"),
      category: get("category"),
      model: get("model"),
      color: get("color"),
      size: get("size"),
      dealer: dealerName,
      notes: get("notes"),
      images: images.map((i) => i.file),
    });
    setRef(res.ref);
    setStatus("done");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  if (status === "done") {
    return (
      <div className="py-10 text-center">
        <div className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-green-100 text-3xl text-green-600">✓</div>
        <h3 className="mt-5 font-display text-2xl text-brand">طلبك وصلنا!</h3>
        <p className="mt-2 text-black/60">رقم الطلب: <b dir="ltr">{ref}</b></p>
        <p className="mx-auto mt-3 max-w-md leading-7 text-black/60">
          هنراجع الموديل ونبلغ التاجر بالسعر والميعاد خلال أيام، وهو هيتواصل معاكي.
        </p>
        <div className="mt-7 flex justify-center gap-3">
          <Link href="/products" className="btn btn-primary">كملي تصفح المنتجات</Link>
          <button onClick={() => { setStatus("idle"); setImages([]); setDealer(""); }} className="btn btn-outline text-brand">طلب جديد</button>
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

      <div className="sm:col-span-2">
        <span className={label}>صورة الموديل * <span className="font-normal text-black/50">(لحد {MAX_IMAGES} صور)</span></span>
        <label
          onDragOver={(e) => e.preventDefault()}
          onDrop={(e) => { e.preventDefault(); addFiles(e.dataTransfer.files); }}
          className="flex cursor-pointer flex-col items-center justify-center gap-2 rounded-2xl border-2 border-dashed border-accent/50 bg-cream px-6 py-10 text-center transition hover:border-accent"
        >
          <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="var(--accent)" strokeWidth="1.6"><path d="M4 16v3a1 1 0 001 1h14a1 1 0 001-1v-3M12 4v12M7 9l5-5 5 5" /></svg>
          <span className="font-bold text-brand">دوسي هنا أو اسحبي الصور</span>
          <span className="text-xs text-black/50">JPG أو PNG — أقل من {MAX_MB} ميجا للصورة</span>
          <input type="file" accept="image/*" multiple className="hidden" onChange={(e) => { addFiles(e.target.files); e.target.value = ""; }} />
        </label>
        {!!images.length && (
          <div className="mt-4 grid grid-cols-4 gap-3">
            {images.map((img, i) => (
              <div key={img.url} className="relative aspect-square overflow-hidden rounded-xl ring-1 ring-black/10">
                <Image src={img.url} alt={`صورة ${i + 1}`} fill className="object-cover" unoptimized />
                <button type="button" onClick={() => removeImg(i)} className="absolute top-1 left-1 grid h-7 w-7 place-items-center rounded-full bg-black/60 text-white" aria-label="حذف">×</button>
              </div>
            ))}
          </div>
        )}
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
        <button disabled={status === "sending"} className="btn btn-primary w-full !py-4 text-lg disabled:opacity-60">
          {status === "sending" ? "جاري الإرسال…" : "ابعتي الطلب"}
        </button>
      </div>
    </form>
  );
}
