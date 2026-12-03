import Image from "next/image";

// مكان الصورة لحد ما صور الموديل توصل
export default function PendingImage({ name, className = "" }: { name: string; className?: string }) {
  return (
    <div className={`bg-ivory-silk relative flex flex-col items-center justify-center gap-4 overflow-hidden p-6 text-center ${className}`}>
      <div className="pointer-events-none absolute inset-4 rounded-xl border border-accent/30" />
      <Image src="/brand/natalia-logo.png" alt="" width={726} height={130} className="h-auto w-2/3 max-w-[260px] opacity-90" />
      <p className="font-display text-lg text-brand">{name}</p>
      <span className="rounded-full bg-white/70 px-3 py-1 text-xs text-black/55">الصور قريبًا</span>
    </div>
  );
}
