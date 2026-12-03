"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { WhatsAppIcon } from "@/components/Icons";
import { defaultRoom, pillowStyles, resolveRoom, roomModels, roomStyles, sheetColors, type RoomState } from "@/lib/room";
import { site, whatsappLink } from "@/lib/site";
import type { RoomScene, View } from "./scene";

type Step = "quilt" | "sheet" | "pillow" | "room";
const steps: { id: Step; title: string; short: string }[] = [
  { id: "quilt", title: "اللحاف / الدفاية", short: "اللحاف" },
  { id: "sheet", title: "الملاية", short: "الملاية" },
  { id: "pillow", title: "المخدات والكوشن", short: "المخدات" },
  { id: "room", title: "شكل الأوضة", short: "الأوضة" },
];
const keys: (keyof RoomState)[] = ["model", "color", "sheet", "pillow", "room"];

export default function RoomDesigner() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const sceneRef = useRef<RoomScene | null>(null);
  const [state, setState] = useState<RoomState>(defaultRoom);
  const [step, setStep] = useState<Step>("quilt");
  const [view, setView] = useState<View>("front");
  const [loading, setLoading] = useState(true);
  const [failed, setFailed] = useState(false);
  const [toast, setToast] = useState("");
  const r = resolveRoom(state);

  // read a shared design from the link (?model=…&color=…)
  useEffect(() => {
    const q = new URLSearchParams(window.location.search);
    const fromUrl = { ...defaultRoom };
    keys.forEach((k) => { const v = q.get(k); if (v) fromUrl[k] = v; });
    setState(fromUrl);
  }, []);

  // load three.js only on this page, in the browser
  useEffect(() => {
    let cancelled = false;
    import("./scene")
      .then(({ createRoomScene }) => {
        if (cancelled || !canvasRef.current) return;
        try {
          sceneRef.current = createRoomScene(canvasRef.current, () => setLoading(false));
          setLook();
        } catch {
          setFailed(true);
        }
      })
      .catch(() => setFailed(true));
    return () => {
      cancelled = true;
      sceneRef.current?.dispose();
      sceneRef.current = null;
    };
  }, []);

  function setLook() {
    const x = resolveRoom(stateRef.current);
    sceneRef.current?.setLook({ fabric: x.color.id, sheetHex: x.sheet.hex, pillow: x.pillow.id, wall: x.room.wall, wood: x.room.wood });
  }
  const stateRef = useRef(state);
  useEffect(() => {
    stateRef.current = state;
    setLook();
    const q = new URLSearchParams();
    keys.forEach((k) => q.set(k, state[k]));
    window.history.replaceState(null, "", `?${q.toString()}`);
  }, [state]);

  const update = (patch: Partial<RoomState>) => setState((s) => ({ ...s, ...patch }));
  const flash = (msg: string) => { setToast(msg); window.setTimeout(() => setToast(""), 2500); };

  const summary: [string, string][] = [
    ["اللحاف", `${r.model.name} – ${r.color.name}`],
    ["الملاية", r.sheet.name],
    ["المخدات", r.pillow.name],
    ["الأوضة", r.room.name],
  ];
  const shareUrl = () => `${site.url}/design-room?${keys.map((k) => `${k}=${state[k]}`).join("&")}`;
  const waMessage = [
    "أهلًا امبريال، صممت أوضتي على الموقع وعايزة أطلب التشكيلة دي:",
    ...summary.map(([a, b]) => `• ${a}: ${b}`),
    `شوفوها هنا: ${shareUrl()}`,
  ].join("\n");
  const customModel = `تشكيلة من «صمّمي أوضتك»: ${summary.map(([a, b]) => `${a} ${b}`).join("، ")}`;

  async function share() {
    const url = shareUrl();
    try {
      if (navigator.share) await navigator.share({ title: "تشكيلة أوضتي من امبريال", url });
      else { await navigator.clipboard.writeText(url); flash("اتنسخ اللينك ✓"); }
    } catch { /* user closed the share sheet */ }
  }
  function save() {
    const data = sceneRef.current?.snapshot();
    if (!data) return;
    const a = document.createElement("a");
    a.href = data;
    a.download = `imperial-${r.model.id}-${r.color.id}.jpg`;
    a.click();
  }
  function changeView(v: View) { setView(v); sceneRef.current?.setView(v); }

  const value: Record<Step, React.ReactNode> = {
    quilt: <><i className="inline-block h-4 w-4 rounded-full bg-cover ring-1 ring-black/10" style={{ backgroundImage: `url(/3d/fabric/${r.color.id}-sw.jpg)` }} />{r.model.name} · {r.color.name}</>,
    sheet: <><i className="inline-block h-4 w-4 rounded-full ring-1 ring-black/10" style={{ background: r.sheet.hex }} />{r.sheet.name}</>,
    pillow: r.pillow.name,
    room: r.room.name,
  };

  const chip = (on: boolean) => `rounded-full border-[1.5px] px-4 py-2 text-sm font-bold transition ${on ? "border-accent bg-accent-light text-brand" : "border-black/10 bg-white hover:border-accent/60"}`;
  const dot = (on: boolean) => `h-11 w-11 rounded-full border-[3px] border-white bg-cover transition ${on ? "outline outline-[2.5px] outline-accent scale-105" : "outline outline-[1.5px] outline-black/10 hover:outline-accent/60"}`;

  const body: Record<Step, React.ReactNode> = {
    quilt: (
      <>
        <div className="no-scrollbar -mx-1 flex gap-2.5 overflow-x-auto px-1 pb-1 lg:grid lg:grid-cols-5 lg:overflow-visible">
          {roomModels.map((m) => (
            <button key={m.id} onClick={() => update({ model: m.id, color: m.colors[0].id })} className={`w-22 shrink-0 overflow-hidden rounded-2xl border-2 bg-cream text-center text-xs font-bold text-brand transition lg:w-auto ${m.id === r.model.id ? "border-accent shadow-md" : "border-transparent hover:border-accent/40"}`}>
              <span className="relative block aspect-square"><Image src={m.thumb} alt="" fill sizes="96px" className="object-cover object-[50%_60%]" /></span>
              <span className="block py-1.5">{m.name}</span>
            </button>
          ))}
        </div>
        <p className="mt-4 mb-2 text-sm text-black/60">اللون: <b className="text-brand">{r.color.name}</b></p>
        <div className="flex flex-wrap gap-2.5">
          {r.model.colors.map((c) => (
            <button key={c.id} aria-label={c.name} title={c.name} onClick={() => update({ color: c.id })} className={dot(c.id === r.color.id)} style={{ backgroundImage: `url(/3d/fabric/${c.id}-sw.jpg)` }} />
          ))}
        </div>
        <Link href={`/products/${r.model.slug}`} className="mt-4 inline-block text-sm font-bold text-accent hover:underline">صفحة موديل {r.model.name} ←</Link>
      </>
    ),
    sheet: (
      <div className="flex flex-wrap gap-2.5">
        {sheetColors.map((c) => (
          <button key={c.id} aria-label={c.name} title={c.name} onClick={() => update({ sheet: c.id })} className={dot(c.id === r.sheet.id)} style={{ background: c.hex }} />
        ))}
      </div>
    ),
    pillow: (
      <div className="flex flex-wrap gap-2">
        {pillowStyles.map((p) => <button key={p.id} onClick={() => update({ pillow: p.id })} className={chip(p.id === r.pillow.id)}>{p.name}</button>)}
      </div>
    ),
    room: (
      <div className="flex flex-wrap gap-2">
        {roomStyles.map((p) => (
          <button key={p.id} onClick={() => update({ room: p.id })} className={`${chip(p.id === r.room.id)} flex items-center gap-2`}>
            <i className="h-4 w-4 rounded-full ring-1 ring-black/10" style={{ background: `linear-gradient(135deg, ${p.wall} 50%, ${p.wood} 50%)` }} />{p.name}
          </button>
        ))}
      </div>
    ),
  };

  return (
    <div className="flex flex-col-reverse gap-0 lg:grid lg:grid-cols-[400px_1fr] lg:items-start lg:gap-6">
      {/* PANEL */}
      <aside className="relative z-10 -mt-6 overflow-hidden rounded-t-[1.75rem] bg-white shadow-[0_-10px_30px_-18px_rgba(0,0,0,.3)] lg:mt-0 lg:rounded-[1.75rem] lg:border lg:border-accent/20 lg:shadow-[0_20px_50px_-30px_rgba(111,75,16,.35)]">
        {/* mobile tabs */}
        <div className="no-scrollbar flex gap-1.5 overflow-x-auto px-4 pt-4 lg:hidden">
          {steps.map((s, i) => (
            <button key={s.id} onClick={() => setStep(s.id)} className={`shrink-0 rounded-full border px-4 py-2 text-sm font-bold ${step === s.id ? "border-brand bg-brand text-white" : "border-accent/20 bg-cream text-brand"}`}>
              {i + 1}. {s.short}
            </button>
          ))}
        </div>
        <div className="px-4 pt-4 pb-5 lg:hidden">{body[step]}</div>

        {/* desktop accordion */}
        <div className="hidden lg:block">
          {steps.map((s, i) => {
            const open = step === s.id;
            return (
              <div key={s.id} className="border-b border-black/5">
                <button onClick={() => setStep(s.id)} aria-expanded={open} className="flex w-full items-center gap-3 px-5 py-4 text-start">
                  <span className={`grid h-8 w-8 shrink-0 place-items-center rounded-full text-sm font-bold ${open ? "bg-gold text-white" : "bg-accent-light text-brand"}`}>{i + 1}</span>
                  <span className="flex-1 font-bold">{s.title}</span>
                  <span className="flex items-center gap-1.5 text-[13px] font-bold text-accent">{value[s.id]}</span>
                </button>
                {open && <div className="px-5 pb-5">{body[s.id]}</div>}
              </div>
            );
          })}
        </div>

        {/* summary */}
        <div className="bg-cream p-5">
          <h2 className="mb-2 font-display text-lg text-brand">تشكيلتك</h2>
          {summary.map(([a, b]) => (
            <div key={a} className="flex justify-between border-b border-dashed border-accent/30 py-1.5 text-sm">
              <span className="text-black/50">{a}</span><span className="font-bold">{b}</span>
            </div>
          ))}
          <div className="mt-4 flex flex-col gap-2.5">
            <a href={whatsappLink(waMessage)} target="_blank" rel="noopener noreferrer" className="btn btn-whatsapp w-full"><WhatsAppIcon /> ابعتي التشكيلة على واتساب</a>
            <Link href={`/contact?model=${encodeURIComponent(customModel)}#custom`} className="btn btn-accent w-full">✨ عايزة تعديل؟ اطلبيها تصميم خاص</Link>
            <div className="flex gap-2.5">
              <button onClick={save} className="btn btn-outline flex-1 !px-3 !py-2.5 text-sm">📷 احفظي صورة</button>
              <button onClick={share} className="btn btn-outline flex-1 !px-3 !py-2.5 text-sm">🔗 شاركيها</button>
            </div>
          </div>
          <p className="mt-3 text-center text-xs text-black/45">السعر والتوافر هيوصلوكي من أقرب تاجر امبريال</p>
        </div>
      </aside>

      {/* VIEWER */}
      <div className="relative h-[46svh] min-h-[300px] overflow-hidden bg-[#efe4cf] lg:sticky lg:top-28 lg:h-[calc(100svh-9rem)] lg:min-h-[520px] lg:rounded-[1.75rem] lg:border lg:border-accent/20 lg:shadow-[0_20px_50px_-25px_rgba(111,75,16,.4)]">
        <canvas ref={canvasRef} className="block h-full w-full cursor-grab touch-none active:cursor-grabbing" aria-label="سرير 3D بالتشكيلة اللي اخترتيها" />
        {loading && !failed && <div className="absolute inset-0 grid place-items-center bg-[#efe4cf] text-sm font-bold text-brand">بنجهّز الأوضة…</div>}
        {failed && <div className="absolute inset-0 grid place-items-center bg-[#efe4cf] p-6 text-center text-sm text-brand">الجهاز ده مش بيدعم العرض الـ 3D، بس تقدري تكملي اختيار التشكيلة وتبعتيها.</div>}
        <span className="absolute top-4 right-4 flex items-center gap-2 rounded-full border border-accent/30 bg-white/85 px-3.5 py-1.5 text-[13px] font-bold text-brand backdrop-blur">
          <b className="bg-gold rounded-full px-2 text-[11px] text-white">3D</b> أوضتك
        </span>
        <div className="absolute top-4 left-4 hidden gap-2 sm:flex">
          <button onClick={() => sceneRef.current?.spin()} className="rounded-full border border-accent/30 bg-white/85 px-3.5 py-1.5 text-[13px] font-bold text-brand backdrop-blur">⟲ لفّة</button>
        </div>
        <div className="absolute right-4 bottom-4 hidden gap-1.5 sm:flex">
          {([["front", "من قدّام"], ["top", "من فوق"], ["side", "من الجنب"]] as [View, string][]).map(([v, n]) => (
            <button key={v} onClick={() => changeView(v)} className={`rounded-full border border-accent/30 px-3 py-1 text-xs font-bold backdrop-blur ${view === v ? "bg-brand text-white" : "bg-white/85 text-brand"}`}>{n}</button>
          ))}
        </div>
        <span className="pointer-events-none absolute bottom-4 left-4 hidden rounded-full bg-[#3a2c17]/70 px-4 py-1.5 text-[13px] text-white lg:block">👆 لفّي وقرّبي بصباعك</span>
        {toast && <span className="absolute bottom-14 left-1/2 -translate-x-1/2 rounded-full bg-brand px-4 py-2 text-sm text-white">{toast}</span>}
      </div>
    </div>
  );
}
