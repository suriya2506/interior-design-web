"use client";

import React, { useEffect } from "react";
import Link from "next/link";
import { primaryNavItems, startProjectCTA } from "@/data/navigation";
import { siteConfig } from "@/config/site";
import { X, ArrowUpRight, Phone, MessageSquare } from "lucide-react";

interface MobileNavigationProps {
  isOpen: boolean;
  onClose: () => void;
  pathname: string;
}

export function MobileNavigation({
  isOpen,
  onClose,
  pathname,
}: MobileNavigationProps) {
  // Lock body scroll and handle Escape key
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
      }
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 lg:hidden flex flex-col bg-[#F4F1EA] transition-opacity duration-300"
      role="dialog"
      aria-modal="true"
      aria-label="Mobile Navigation Menu"
    >
      {/* Drawer Header */}
      <div className="flex items-center justify-between px-6 py-5 border-b border-[#D9D5CB]">
        <div>
          <span className="font-serif-editorial text-xl font-medium text-[#292B27]">
            {siteConfig.shortName}
          </span>
          <span className="block font-mono-tech text-[10px] tracking-widest text-[#74756E] uppercase">
            Navigation
          </span>
        </div>

        <button
          type="button"
          onClick={onClose}
          className="p-2.5 text-[#292B27] hover:bg-[#292B27]/5 rounded-xs focus:outline-none focus:ring-2 focus:ring-[#292B27]"
          aria-label="Close navigation"
        >
          <X className="w-6 h-6" />
        </button>
      </div>

      {/* Nav Links */}
      <nav className="flex-1 overflow-y-auto px-6 py-8 space-y-4">
        {primaryNavItems.map((item, index) => {
          const isActive =
            item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);

          return (
            <Link
              key={item.href}
              href={item.href}
              onClick={onClose}
              className={`flex items-center justify-between py-3 border-b border-[#EAE6DE] text-lg font-serif-editorial transition-colors ${
                isActive
                  ? "text-[#292B27] font-semibold pl-2 border-l-2 border-l-[#80674F]"
                  : "text-[#52544F] hover:text-[#292B27]"
              }`}
            >
              <div className="flex items-center gap-3">
                <span className="font-mono-tech text-xs text-[#80674F]">
                  0{index + 1}
                </span>
                <span>{item.label}</span>
              </div>
              <ArrowUpRight className="w-4 h-4 text-[#74756E]" />
            </Link>
          );
        })}

        <div className="pt-6">
          <Link
            href={startProjectCTA.href}
            onClick={onClose}
            className="flex items-center justify-center gap-2 w-full py-4 bg-[#242722] text-[#F4F1EA] text-sm font-medium rounded-xs hover:bg-[#191B17] transition-colors"
          >
            <span>{startProjectCTA.label}</span>
            <ArrowUpRight className="w-4 h-4" />
          </Link>
        </div>
      </nav>

      {/* Drawer Footer Info */}
      <div className="px-6 py-5 bg-[#FBFAF7] border-t border-[#D9D5CB] text-xs text-[#74756E] space-y-2">
        <div className="font-mono-tech text-[10px] uppercase tracking-wider text-[#80674F]">
          Studio Consultation
        </div>
        <div className="flex items-center justify-between">
          <span>{siteConfig.city}</span>
          <span>{siteConfig.hours}</span>
        </div>
      </div>
    </div>
  );
}
