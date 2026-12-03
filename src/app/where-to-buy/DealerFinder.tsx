"use client";

import { useMemo, useState } from "react";
import { dealers, governorates } from "@/lib/data";
import { PhoneIcon, PinIcon, WhatsAppIcon } from "@/components/Icons";
import { whatsappLink } from "@/lib/site";

function distanceKm(a: { lat: number; lng: number }, b: { lat: number; lng: number }) {
  const R = 6371;
  const dLat = ((b.lat - a.lat) * Math.PI) / 180;
  const dLng = ((b.lng - a.lng) * Math.PI) / 180;
  const x =
    Math.sin(dLat / 2) ** 2 +
    Math.cos((a.lat * Math.PI) / 180) * Math.cos((b.lat * Math.PI) / 180) * Math.sin(dLng / 2) ** 2;
  return 2 * R * Math.asin(Math.sqrt(x));
}

export default function DealerFinder() {
  const [gov, setGov] = useState("all");
  const [q, setQ] = useState("");
  const [loc, setLoc] = useState<{ lat: number; lng: number } | null>(null);
  const [locState, setLocState] = useState<"idle" | "loading" | "error">("idle");

  const locate = () => {
    if (!navigator.geolocation) return setLocState("error");
    setLocState("loading");
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setLoc({ lat: pos.coords.latitude, lng: pos.coords.longitude });
        setGov("all");
        setLocState("idle");
      },
      () => setLocState("error"),
      { timeout: 10000 }
    );
  };

  const list = useMemo(() => {
    const term = q.trim();
    let r = dealers
      .filter((d) => gov === "all" || d.governorate === gov)
      .filter((d) => !term || [d.name, d.city, d.address, d.governorate].some((f) => f.includes(term)))
      .map((d) => ({ ...d, km: loc ? distanceKm(loc, d) : null }));
    if (loc) r = r.sort((a, b) => a.km! - b.km!);
    return r;
  }, [gov, q, loc]);

  return (
    <section className="container-x py-10">
      <div className="mb-8 grid gap-3 rounded-2xl bg-white p-4 shadow-sm ring-1 ring-black/5 md:grid-cols-[1fr_1fr_auto]">
        <select className="field" value={gov} onChange={(e) => setGov(e.target.value)} aria-label="المحافظة">
          <option value="all">كل المحافظات</option>
          {governorates.map((g) => <option key={g}>{g}</option>)}
        </select>
        <input className="field" placeholder="ابحثي بالمنطقة أو اسم التاجر…" value={q} onChange={(e) => setQ(e.target.value)} />
        <button onClick={locate} className="btn btn-primary whitespace-nowrap">
          <PinIcon /> {locState === "loading" ? "بنحدد مكانك…" : "استخدمي موقعي"}
        </button>
      </div>
      {locState === "error" && (
        <p className="mb-6 rounded-xl bg-red-50 p-3 text-sm text-red-700">معرفناش نحدد مكانك — اختاري المحافظة من القائمة.</p>
      )}
      {loc && <p className="mb-6 text-sm text-black/60">التجار مترتبين من الأقرب ليكي.</p>}

      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {list.map((d) => (
          <article key={d.id} className="flex flex-col rounded-2xl border border-black/5 bg-white p-6 shadow-sm transition hover:shadow-md">
            <div className="flex items-start justify-between gap-3">
              <h2 className="font-display text-xl text-brand">{d.name}</h2>
              {d.km !== null && (
                <span className="shrink-0 rounded-full bg-accent-light px-3 py-1 text-xs font-bold text-brand">{d.km.toFixed(1)} كم</span>
              )}
            </div>
            <p className="mt-2 text-sm font-bold text-accent">{d.governorate} — {d.city}</p>
            <p className="mt-1 flex-1 text-sm text-black/60">{d.address}</p>
            <div className="mt-5 grid grid-cols-3 gap-2 text-sm">
              <a href={`tel:${d.phone}`} className="btn btn-outline !px-2 !py-2 text-brand"><PhoneIcon size={16} /> اتصال</a>
              <a href={whatsappLink(`أهلًا ${d.name}، شفت منتجات امبريال على الموقع وعايزة أستفسر`, `2${d.whatsapp ?? d.phone}`)} target="_blank" rel="noreferrer" className="btn btn-whatsapp !px-2 !py-2"><WhatsAppIcon size={16} /> واتساب</a>
              <a href={`https://www.google.com/maps/dir/?api=1&destination=${d.lat},${d.lng}`} target="_blank" rel="noreferrer" className="btn btn-primary !px-2 !py-2"><PinIcon size={16} /> الخريطة</a>
            </div>
          </article>
        ))}
      </div>
      {!list.length && <div className="rounded-2xl bg-cream py-16 text-center text-black/60">مفيش تجار مطابقين — جربي محافظة تانية.</div>}
    </section>
  );
}
