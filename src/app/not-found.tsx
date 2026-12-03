import Link from "next/link";
export default function NotFound() {
  return (
    <div className="container-x py-32 text-center">
      <p className="font-display text-7xl text-accent">404</p>
      <h1 className="section-title mt-4">الصفحة دي مش موجودة</h1>
      <Link href="/" className="btn btn-primary mt-8">ارجعي للرئيسية</Link>
    </div>
  );
}
