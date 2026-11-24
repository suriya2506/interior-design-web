"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { siteConfig } from "@/config/site";
import { primaryNavItems, startProjectCTA } from "@/data/navigation";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { MobileNavigation } from "./MobileNavigation";

export function SiteHeader() {
  const pathname = usePathname();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <header
        className={`sticky top-0 z-50 transition-all duration-300 ${
          isScrolled
            ? "bg-[#F4F1EA]/95 backdrop-blur-md border-b border-[#D9D5CB] shadow-subtle py-3.5"
            : "bg-[#F4F1EA]/80 backdrop-blur-sm border-b border-[#D9D5CB]/60 py-5"
        }`}
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 flex items-center justify-between">
          
          {/* Studio Brand Wordmark */}
          <Link
            href="/"
            className="group flex flex-col focus:outline-none focus:ring-2 focus:ring-[#292B27] rounded-xs"
          >
            <span className="font-serif-editorial text-xl sm:text-2xl font-medium tracking-wide text-[#292B27] group-hover:text-[#80674F] transition-colors">
              {siteConfig.shortName}
            </span>
            <span className="font-mono-tech text-[10px] tracking-widest text-[#74756E] uppercase -mt-0.5">
              Interior Studio
            </span>
          </Link>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-7 text-xs font-medium tracking-normal text-[#52544F]">
            {primaryNavItems.map((item) => {
              const isActive =
                item.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(item.href);

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`relative py-1 transition-colors hover:text-[#292B27] ${
                    isActive ? "text-[#292B27] font-semibold" : ""
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <span className="absolute bottom-0 left-0 right-0 h-[1.5px] bg-[#80674F] rounded-full animate-in fade-in duration-200" />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Desktop Action CTA & Mobile Trigger */}
          <div className="flex items-center gap-4">
            <Link
              href={startProjectCTA.href}
              className="hidden sm:inline-flex items-center gap-2 px-5 py-2.5 bg-[#242722] text-[#F4F1EA] text-xs font-medium rounded-xs hover:bg-[#191B17] hover:gap-3 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-[#292B27] focus:ring-offset-2"
            >
              <span>{startProjectCTA.label}</span>
              <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>

            {/* Mobile Menu Trigger */}
            <button
              type="button"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="lg:hidden p-2 text-[#292B27] hover:bg-[#292B27]/5 rounded-xs transition-colors focus:outline-none focus:ring-2 focus:ring-[#292B27]"
              aria-label={isMobileMenuOpen ? "Close menu" : "Open menu"}
              aria-expanded={isMobileMenuOpen}
            >
              {isMobileMenuOpen ? (
                <X className="w-6 h-6" />
              ) : (
                <Menu className="w-6 h-6" />
              )}
            </button>
          </div>

        </div>
      </header>

      {/* Accessible Mobile Drawer Navigation */}
      <MobileNavigation
        isOpen={isMobileMenuOpen}
        onClose={() => setIsMobileMenuOpen(false)}
        pathname={pathname}
      />
    </>
  );
}
