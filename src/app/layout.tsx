import type { Metadata, Viewport } from "next";
import "./globals.css";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { FloatingContactDock } from "@/components/layout/FloatingContactDock";
import { siteConfig } from "@/config/site";
import { generateWhatsAppLink } from "@/lib/whatsapp";
import { MessageCircle, Phone } from "lucide-react";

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
  const whatsappLink = generateWhatsAppLink({
    propertyType: "General enquiry",
    location: siteConfig.city,
    rooms: [],
    budget: "",
    timeline: "",
    style: "",
  });

  return (
    <html lang="en">
      <body className="font-sans min-h-screen flex flex-col bg-[#F4F1EA] text-[#292B27] antialiased pb-24 md:pb-0">
        <SiteHeader />
        <main className="flex-1 w-full">{children}</main>
        <div className="hidden md:block">
          <FloatingContactDock />
        </div>
        <SiteFooter />
        <nav
          aria-label="Quick contact"
          className="fixed inset-x-0 bottom-0 z-50 border-t border-[#3E423B] bg-[#242722] px-4 pt-3 pb-[calc(0.75rem+env(safe-area-inset-bottom))] md:hidden"
        >
          <div className="mx-auto flex max-w-lg gap-3">
            <a
              href={`tel:${siteConfig.phone.replace(/[^\d+]/g, "")}`}
              className="inline-flex min-h-11 flex-1 items-center justify-center gap-2 rounded-xs bg-[#F4F1EA] px-4 py-3 text-xs font-medium text-[#242722] transition-colors hover:bg-[#D9D5CB] focus:outline-none focus:ring-2 focus:ring-[#D7C6AE] focus:ring-offset-2 focus:ring-offset-[#242722]"
            >
              <Phone className="h-4 w-4" aria-hidden="true" />
              Call Now
            </a>
            {whatsappLink ? (
              <a
                href={whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 flex-1 items-center justify-center gap-2 rounded-xs bg-[#3E6B48] px-4 py-3 text-xs font-medium text-white transition-colors hover:bg-[#34593D] focus:outline-none focus:ring-2 focus:ring-[#D7C6AE] focus:ring-offset-2 focus:ring-offset-[#242722]"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                WhatsApp
              </a>
            ) : (
              <button
                type="button"
                disabled
                title="WhatsApp contact is not configured"
                className="inline-flex min-h-11 flex-1 cursor-not-allowed items-center justify-center gap-2 rounded-xs bg-[#3E6B48]/50 px-4 py-3 text-xs font-medium text-white/70"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                WhatsApp
              </button>
            )}
          </div>
        </nav>
      </body>
    </html>
  );
}
