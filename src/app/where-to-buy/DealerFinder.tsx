"use client";

import { useMemo, useState } from "react";
import { dealers, governorates, isMobile, whatsappOf } from "@/lib/dealers";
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

// one card per branch, so filtering by governorate and sorting by distance work per location
const rows = dealers.flatMap((d) =>
  d.branches.map((br, i) => ({
    key: `${d.id}-${i}`,
    dealer: d,
    branch: br,
    others: d.branches.filter((_, j) => j !== i),
    phones: br.phones ?? d.phones,
  }))
);

function FacebookIcon({ size = 16 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M13.5 21v-7.5h2.6l.4-3h-3V8.6c0-.9.3-1.5 1.5-1.5H16.6V4.4c-.3 0-1.2-.1-2.3-.1-2.3 0-3.8 1.4-3.8 3.9v2.3H8v3h2.5V21h3z" />
    </svg>
  );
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
    let r = rows
      .filter((x) => gov === "all" || x.branch.governorate === gov)
      .filter((x) => !term || [x.dealer.name, x.branch.city, x.branch.address, x.branch.governorate].some((f) => f.includes(term)))
      .map((x) => ({ ...x, km: loc ? distanceKm(loc, x.branch) : null }));
    if (loc) r = r.sort((a, b) => a.km! - b.km!);
    return r;
  }, [gov, q, loc]);

  return (
    <section className="container-x py-10">
      <div className="mb-4 grid gap-3 rounded-2xl bg-white p-4 shadow-sm ring-1 ring-black/5 md:grid-cols-[1fr_1fr_auto]">
        <select className="field" value={gov} onChange={(e) => setGov(e.target.value)} aria-label="المحافظة">
          <option value="all">كل المحافظات</option>
          {governorates.map((g) => <option key={g.name} value={g.name}>{g.name} ({g.count})</option>)}
        </select>
        <input className="field" placeholder="ابحثي بالمنطقة أو اسم التاجر…" value={q} onChange={(e) => setQ(e.target.value)} />
        <button onClick={locate} className="btn btn-primary whitespace-nowrap">
          <PinIcon /> {locState === "loading" ? "بنحدد مكانك…" : "استخدمي موقعي"}
        </button>
      </div>
      <p className="mb-6 text-sm text-black/55">
        {dealers.length} تاجر · {rows.length} فرع في {governorates.length} محافظة
        {loc && " — مترتبين من الأقرب ليكي (المسافة تقريبية)"}
      </p>
      {locState === "error" && (
        <p className="mb-6 rounded-xl bg-red-50 p-3 text-sm text-red-700">معرفناش نحدد مكانك — اختاري المحافظة من القائمة.</p>
      )}

      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {list.map(({ key, dealer: d, branch: br, others, phones, km }) => {
          const call = phones[0];
          const wa = phones.find(isMobile) ?? whatsappOf(d);
          const map = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${d.name} ${br.address} ${br.city} ${br.governorate}`)}`;
          return (
            <article key={key} className="flex flex-col rounded-2xl border border-black/5 bg-white p-6 shadow-sm transition hover:shadow-md">
              <div className="flex items-start justify-between gap-3">
                <h2 className="font-display text-xl leading-snug text-brand">{d.name}</h2>
                {km !== null && (
                  <span className="shrink-0 rounded-full bg-accent-light px-3 py-1 text-xs font-bold text-brand">~{km < 10 ? km.toFixed(1) : Math.round(km)} كم</span>
                )}
              </div>
              <p className="mt-2 text-sm font-bold text-accent">{br.governorate}{br.city !== br.governorate && ` — ${br.city}`}</p>
              <p className="mt-1 text-sm leading-6 text-black/65">{br.address}</p>
              {!!phones.length && (
                <p className="mt-2 text-sm text-black/55" dir="ltr" style={{ textAlign: "right" }}>
                  {phones.map((p, i) => <a key={p} href={`tel:${p}`} className="hover:text-brand">{i > 0 && " · "}{p}</a>)}
                </p>
              )}
              {!!others.length && (
                <p className="mt-2 text-xs text-black/45">
                  وليه كمان {others.length === 1 ? "فرع" : `${others.length} فروع`} في: {[...new Set(others.map((o) => o.city))].join("، ")}
                </p>
              )}
              <div className="mt-auto grid grid-cols-2 gap-2 pt-5 text-sm sm:grid-cols-4">
                {call && <a href={`tel:${call}`} className="btn btn-outline !px-2 !py-2 text-brand"><PhoneIcon size={16} /> اتصال</a>}
                {wa && <a href={whatsappLink(`أهلًا ${d.name}، شفت منتجات امبريال على الموقع وعايزة أستفسر`, `2${wa}`)} target="_blank" rel="noreferrer" className="btn btn-whatsapp !px-2 !py-2"><WhatsAppIcon size={16} /> واتساب</a>}
                <a href={map} target="_blank" rel="noreferrer" className="btn btn-primary !px-2 !py-2"><PinIcon size={16} /> الخريطة</a>
                {d.facebook && <a href={d.facebook} target="_blank" rel="noreferrer" className="btn !bg-[#1877f2] !px-2 !py-2 text-white"><FacebookIcon /> فيسبوك</a>}
              </div>
            </article>
          );
        })}
      </div>
      {!list.length && <div className="rounded-2xl bg-cream py-16 text-center text-black/60">مفيش تجار مطابقين — جربي محافظة تانية.</div>}
    </section>
  );
}
