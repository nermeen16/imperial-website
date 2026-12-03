import Image from "next/image";
import Link from "next/link";

export default function Logo({ className = "h-11 w-auto" }: { className?: string }) {
  return (
    <Link href="/" aria-label="امبريال - الرئيسية" className="shrink-0">
      <Image src="/brand/imperial-logo.png" alt="Imperial — Luxury in every detail, since 1983" width={869} height={200} priority className={className} />
    </Link>
  );
}
