import type { Metadata } from "next";
import { El_Messiri, Tajawal } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WhatsAppFloat from "@/components/WhatsAppFloat";
import MobileTabBar from "@/components/MobileTabBar";
import { site } from "@/lib/site";

const body = Tajawal({ variable: "--font-body", subsets: ["arabic", "latin"], weight: ["400", "500", "700", "800"] });
const heading = El_Messiri({ variable: "--font-heading", subsets: ["arabic", "latin"], weight: ["500", "600", "700"] });

export const viewport = { viewportFit: "cover", themeColor: "#ffffff" };

export const metadata: Metadata = {
  title: { default: `${site.name} | ${site.tagline}`, template: `%s | ${site.name}` },
  description: site.description,
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ar" dir="rtl">
      <body className={`${body.variable} ${heading.variable} font-sans antialiased pb-[calc(4rem+env(safe-area-inset-bottom))] xl:pb-0`}>
        <Header />
        <main className="min-h-[60vh]">{children}</main>
        <Footer />
        <WhatsAppFloat />
        <MobileTabBar />
      </body>
    </html>
  );
}
