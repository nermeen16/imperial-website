// لوجو مؤقت — استبدليه بلوجو امبريال الرسمي:
// حطي الملف في public/logo.svg وغيّري USE_IMAGE_LOGO لـ true
import Image from "next/image";
import Link from "next/link";

const USE_IMAGE_LOGO = false;

export default function Logo({ light = false }: { light?: boolean }) {
  const color = light ? "#fff" : "var(--brand)";
  return (
    <Link href="/" className="flex items-center gap-2" aria-label="امبريال - الرئيسية">
      {USE_IMAGE_LOGO ? (
        <Image src="/logo.svg" alt="Imperial" width={150} height={48} priority />
      ) : (
        <>
          <svg width="34" height="30" viewBox="0 0 34 30" aria-hidden>
            <path d="M2 24 L4 8 L11 15 L17 3 L23 15 L30 8 L32 24 Z" fill="var(--accent)" />
            <rect x="2" y="25" width="30" height="4" rx="1" fill="var(--accent)" />
            <circle cx="17" cy="3" r="2.4" fill="var(--accent)" />
          </svg>
          <span className="flex flex-col leading-none">
            <span dir="ltr" style={{ color, letterSpacing: ".22em" }} className="font-display text-xl font-bold">
              IMPERIAL
            </span>
            <span style={{ color: light ? "#e9dcc5" : "var(--accent)" }} className="text-[11px] tracking-wider">
              للمفروشات
            </span>
          </span>
        </>
      )}
    </Link>
  );
}
