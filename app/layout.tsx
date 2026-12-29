import type { Metadata, Viewport } from "next";
import { InstallReady } from "@/components/Install";
import { BottomNav, Header, SideNav } from "@/components/Nav";
import { MENU } from "@/content/menu";
import "./globals.css";

export const metadata: Metadata = {
  title: { default: "한국어 첫걸음 - 우즈벡어로 배우기", template: "%s · 한국어 첫걸음" },
  description: "Oʻzbek tilida koreys tilini oʻrganing: hangul, qoʻshimchalar, soʻzlar va gaplar.",
  appleWebApp: { capable: true, title: "한국어 첫걸음", statusBarStyle: "default" },
};

export const viewport: Viewport = { width: "device-width", initialScale: 1, themeColor: "#0b668c" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="uz">
      <body className="group/body min-h-dvh pl-(--side)">
        <SideNav menu={MENU.map(({ ko, uz, href, items }) => ({ ko, uz, href, items: items.flatMap((x) => (x.href ? [{ ko: x.ko, uz: x.uz, href: x.href }] : [])) }))} />
        <Header />
        <main className="mx-auto max-w-2xl px-4 pt-4 pb-24 lg:max-w-4xl lg:pb-10 lg:group-has-data-wide/body:max-w-7xl">{children}</main>
        <BottomNav />
        <InstallReady />
      </body>
    </html>
  );
}
