// إعدادات عامة للموقع — غيّري الأرقام واللينكات هنا
export const site = {
  name: "امبريال",
  nameEn: "IMPERIAL",
  // دومين الموقع بعد الرفع على Vercel
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://imperial.vercel.app",
  tagline: "كل اللي العروسة محتاجاه لبيتها",
  description:
    "امبريال للمفروشات: مفارش، ملايات، كوفرتات، بطاطين ولحافات بجودة عالية — متاحة عند تجارنا في كل المحافظات.",
  // رقم الواتساب بالصيغة الدولية بدون + أو مسافات
  whatsapp: "201000000000",
  phone: "+20 100 000 0000",
  email: "info@imperial-home.com",
  address: "القاهرة، مصر",
  social: {
    facebook: "#",
    instagram: "#",
    tiktok: "#",
  },
};

export function whatsappLink(message: string, number: string = site.whatsapp) {
  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
}

export const navLinks = [
  { href: "/", label: "الرئيسية" },
  { href: "/products", label: "المنتجات" },
  { href: "/where-to-buy", label: "أقرب تاجر" },
  { href: "/traders", label: "للتجار" },
  { href: "/contact", label: "تصميم خاص وتواصل" },
];
