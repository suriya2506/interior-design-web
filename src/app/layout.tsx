import type { Metadata, Viewport } from "next";
import "./globals.css";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { FloatingContactDock } from "@/components/layout/FloatingContactDock";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: {
    template: `%s | ${siteConfig.brandName}`,
    default: `${siteConfig.brandName} — Architectural Interior Design`,
  },
  description: siteConfig.tagline,
  keywords: [
    "interior design",
    "architecture studio",
    "modular kitchens",
    "residential interiors",
    "commercial interior design",
    "lighting design",
  ],
  authors: [{ name: siteConfig.brandName }],
  creator: siteConfig.brandName,
  openGraph: {
    type: "website",
    locale: "en_IN",
    siteName: siteConfig.brandName,
    title: `${siteConfig.brandName} — Architectural Interior Design`,
    description: siteConfig.tagline,
  },
};

export const viewport: Viewport = {
  themeColor: "#F4F1EA",
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="font-sans min-h-screen flex flex-col bg-[#F4F1EA] text-[#292B27] antialiased">
        <SiteHeader />
        <main className="flex-1 w-full">{children}</main>
        <FloatingContactDock />
        <SiteFooter />
      </body>
    </html>
  );
}
