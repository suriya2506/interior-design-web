import Link from "next/link";
import { siteConfig } from "@/config/site";
import { ArrowUpRight } from "lucide-react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "The Studio & Philosophy",
  description: "An architectural interior practice founded on spatial restraint, honest materials, and considered craftsmanship.",
};

export default function StudioPage() {
  return (
    <div className="py-12 sm:py-20 max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 space-y-20">
      
      {/* Intro */}
      <div className="max-w-3xl space-y-6">
        <span className="font-mono-tech text-xs tracking-widest text-[#80674F] uppercase font-semibold">
          01 / THE STUDIO
        </span>
        <h1 className="font-serif-editorial text-4xl sm:text-6xl text-[#292B27] font-medium leading-tight">
          Spaces shaped around the way people live, work and gather.
        </h1>
        <p className="text-lg sm:text-xl text-[#52544F] leading-relaxed">
          {siteConfig.brandName} is an architectural interior practice dedicated to the idea that thoughtful spaces produce calmer lives.
        </p>
      </div>

      {/* Visual Break Frame */}
      <div className="relative w-full h-72 sm:h-96 bg-[#EAE6DE] border border-[#D9D5CB] rounded-xs flex items-center justify-center">
        <img
          src="/images/studio/workshop.jpg"
          alt="Studio Workshop and Material Archive"
          className="w-full h-full object-cover rounded-xs"
        />
      </div>

      {/* Core Studio Principles */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-8 border-t border-[#D9D5CB]">
        <div className="space-y-3">
          <span className="font-mono-tech text-xs uppercase tracking-wider text-[#80674F] font-semibold">
            Principle 01
          </span>
          <h2 className="font-serif-editorial text-2xl text-[#292B27]">Material Honesty</h2>
          <p className="text-sm text-[#74756E] leading-relaxed">
            We avoid imitation materials and disposable veneers. We celebrate authentic limestone, open-grained oiled walnut, unfilled travertine, and patinated metals that age gracefully over decades.
          </p>
        </div>

        <div className="space-y-3">
          <span className="font-mono-tech text-xs uppercase tracking-wider text-[#80674F] font-semibold">
            Principle 02
          </span>
          <h2 className="font-serif-editorial text-2xl text-[#292B27]">Atmospheric Balance</h2>
          <p className="text-sm text-[#74756E] leading-relaxed">
            A room must feel comfortable at 7:00 AM in natural morning daylight, at 2:00 PM during concentrated work, and at 9:00 PM during quiet conversation. We calibrate acoustic buffers and 2700K indirect coves.
          </p>
        </div>

        <div className="space-y-3">
          <span className="font-mono-tech text-xs uppercase tracking-wider text-[#80674F] font-semibold">
            Principle 03
          </span>
          <h2 className="font-serif-editorial text-2xl text-[#292B27]">Rigorous Execution</h2>
          <p className="text-sm text-[#74756E] leading-relaxed">
            A beautiful drawing is only a promise. We take full responsibility for millimeter site tolerances, shadow-line joints, concealed mechanical vents, and turnkey contractor supervision.
          </p>
        </div>
      </div>

      {/* Studio Location & Visits Notice */}
      <div className="bg-[#FBFAF7] border border-[#D9D5CB] p-8 sm:p-12 rounded-xs flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div className="space-y-2">
          <span className="font-mono-tech text-xs uppercase tracking-wider text-[#80674F] font-semibold">
            Studio Location
          </span>
          <h3 className="font-serif-editorial text-2xl text-[#292B27]">
            Consultations in {siteConfig.city}
          </h3>
          <p className="text-xs text-[#74756E] max-w-md leading-relaxed">
            {siteConfig.note} Consultations are arranged by advance appointment to ensure full dedicated attention to your project brief.
          </p>
        </div>

        <Link
          href="/contact"
          className="inline-flex items-center gap-2 px-6 py-3.5 bg-[#242722] text-[#F4F1EA] text-xs font-medium rounded-xs hover:bg-[#191B17] transition-colors"
        >
          <span>Schedule Consultation</span>
          <ArrowUpRight className="w-4 h-4" />
        </Link>
      </div>

    </div>
  );
}
