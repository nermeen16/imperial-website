import Image from "next/image";
import Link from "next/link";

export default function Logo({ className = "h-7 w-auto sm:h-8", white = false }: { className?: string; white?: boolean }) {
  return (
    <Link href="/" aria-label="امبريال - الرئيسية" className="shrink-0">
      <Image src={white ? "/brand/imperial-logo-white.png" : "/brand/imperial-logo.png"} alt="Imperial" width={1378} height={184} priority className={className} />
    </Link>
  );
}
