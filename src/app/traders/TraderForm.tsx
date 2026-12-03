"use client";

import { allGovernorates } from "@/lib/data";
import { site, whatsappLink } from "@/lib/site";
import { WhatsAppIcon } from "@/components/Icons";

// المرحلة الأولى: الطلب بيتبعت على واتساب امبريال. (بعدين: API + قاعدة بيانات)
export default function TraderForm() {
  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const g = (k: string) => String(fd.get(k) ?? "").trim();
    const msg = [
      `أهلًا ${site.name}، عايز أبقى تاجر معتمد:`,
      `• اسم المحل: ${g("shop")}`,
      `• الاسم: ${g("owner")}`,
      `• الموبايل: ${g("phone")}`,
      `• المحافظة: ${g("governorate")} — ${g("city")}`,
      `• نوع النشاط: ${g("type")}`,
      g("notes") && `• ملاحظات: ${g("notes")}`,
    ].filter(Boolean).join("\n");
    window.open(whatsappLink(msg), "_blank");
  };
  const label = "mb-2 block text-sm font-bold text-brand";
  return (
    <form onSubmit={onSubmit} className="grid gap-5 sm:grid-cols-2">
      <div><label className={label} htmlFor="shop">اسم المحل / الشركة *</label><input id="shop" name="shop" required className="field" /></div>
      <div><label className={label} htmlFor="owner">اسم المسؤول *</label><input id="owner" name="owner" required className="field" /></div>
      <div><label className={label} htmlFor="tphone">رقم الموبايل *</label><input id="tphone" name="phone" required dir="ltr" inputMode="tel" pattern="01[0125][0-9]{8}" className="field text-right" placeholder="01xxxxxxxxx" /></div>
      <div>
        <label className={label} htmlFor="type">نوع النشاط *</label>
        <select id="type" name="type" required className="field" defaultValue="">
          <option value="" disabled>اختر</option>
          <option>معرض مفروشات</option><option>محل جهاز عرايس</option><option>موزع جملة</option><option>متجر أونلاين</option>
        </select>
      </div>
      <div>
        <label className={label} htmlFor="tgov">المحافظة *</label>
        <select id="tgov" name="governorate" required className="field" defaultValue="">
          <option value="" disabled>اختر المحافظة</option>
          {allGovernorates.map((x) => <option key={x}>{x}</option>)}
        </select>
      </div>
      <div><label className={label} htmlFor="city">المدينة / المنطقة *</label><input id="city" name="city" required className="field" /></div>
      <div className="sm:col-span-2"><label className={label} htmlFor="tnotes">ملاحظات</label><textarea id="tnotes" name="notes" rows={3} className="field" /></div>
      <button className="btn btn-whatsapp sm:col-span-2 !py-4 text-lg"><WhatsAppIcon size={22} /> ابعت الطلب على واتساب</button>
    </form>
  );
}
