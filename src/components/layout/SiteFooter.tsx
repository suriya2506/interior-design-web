"use client";

import React, { useState } from "react";
import Link from "next/link";
import { siteConfig } from "@/config/site";
import { primaryNavItems, footerServiceLinks, allPublishedRoutes } from "@/data/navigation";
import { ChevronDown, ChevronUp, ArrowUpRight } from "lucide-react";

export function SiteFooter() {
  const [isDirectoryOpen, setIsDirectoryOpen] = useState(false);

  return (
    <footer className="bg-[#242722] text-[#F4F1EA] border-t border-[#3E423B] mt-auto">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 py-16 sm:py-20">
        
        {/* Main Footer Columns */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 lg:gap-8 pb-12 border-b border-white/10">
          
          {/* Brand Summary */}
          <div className="lg:col-span-2 space-y-4">
            <div className="font-serif-editorial text-2xl font-medium tracking-wide">
              {siteConfig.brandName}
            </div>
            <p className="text-sm text-[#D9D5CB] max-w-sm leading-relaxed">
              {siteConfig.tagline}
            </p>
            <div className="pt-2">
              <span className="inline-block font-mono-tech text-[10px] tracking-widest text-[#D7C6AE] uppercase bg-white/5 border border-white/10 px-2.5 py-1 rounded-xs">
                Demo Studio Portfolio &bull; Original Concept
              </span>
            </div>
          </div>

          {/* Navigation Links */}
          <div className="space-y-3">
            <div className="font-mono-tech text-xs tracking-widest text-[#D7C6AE] uppercase font-semibold">
              Studio
            </div>
            <ul className="space-y-2 text-xs text-[#D9D5CB]">
              {primaryNavItems.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="hover:text-white transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services Links */}
          <div className="space-y-3">
            <div className="font-mono-tech text-xs tracking-widest text-[#D7C6AE] uppercase font-semibold">
              Disciplines
            </div>
            <ul className="space-y-2 text-xs text-[#D9D5CB]">
              {footerServiceLinks.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="hover:text-white transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Studio Contact / Enquiries */}
          <div className="space-y-3">
            <div className="font-mono-tech text-xs tracking-widest text-[#D7C6AE] uppercase font-semibold">
              Enquiries
            </div>
            <div className="space-y-2 text-xs text-[#D9D5CB]">
              <p>
                <span className="text-[#989991] block">Location:</span>
                {siteConfig.city}
              </p>
              <p>
                <span className="text-[#989991] block">Hours:</span>
                {siteConfig.hours}
              </p>
              <p>
                <span className="text-[#989991] block">Direct Consultation:</span>
                <span className="font-mono-tech text-[11px] text-[#D7C6AE]">
                  {siteConfig.phone}
                </span>
              </p>
            </div>
          </div>

        </div>

        {/* Collapsible Published Pages Directory */}
        <div className="py-6 border-b border-white/10">
          <button
            type="button"
            onClick={() => setIsDirectoryOpen(!isDirectoryOpen)}
            className="flex items-center justify-between w-full text-xs font-mono-tech text-[#D7C6AE] hover:text-white transition-colors py-1 focus:outline-none focus:ring-1 focus:ring-white"
            aria-expanded={isDirectoryOpen}
          >
            <span>ALL PUBLISHED PAGES & DIRECTORY ({allPublishedRoutes.length})</span>
            {isDirectoryOpen ? (
              <ChevronUp className="w-4 h-4" />
            ) : (
              <ChevronDown className="w-4 h-4" />
            )}
          </button>

          {isDirectoryOpen && (
            <div className="pt-4 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3 text-xs text-[#D9D5CB] animate-in fade-in duration-200">
              {allPublishedRoutes.map((route) => (
                <Link
                  key={route.href}
                  href={route.href}
                  className="p-2 bg-white/5 hover:bg-white/10 rounded-xs flex items-center justify-between transition-colors"
                >
                  <span>{route.label}</span>
                  <ArrowUpRight className="w-3 h-3 text-[#D7C6AE]" />
                </Link>
              ))}
            </div>
          )}
        </div>

        {/* Bottom Bar: Copyright & Terms */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#989991]">
          <p>
            &copy; {new Date().getFullYear()} {siteConfig.shortName} Interior Studio. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <span>Illustrative Portfolio Project</span>
            <span className="w-1 h-1 rounded-full bg-[#989991]"></span>
            <span>WCAG 2.1 AA Compliant</span>
          </div>
        </div>

      </div>
    </footer>
  );
}
