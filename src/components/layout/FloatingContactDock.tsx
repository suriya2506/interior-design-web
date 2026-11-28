"use client";

import React, { useState, useEffect, useRef } from "react";
import { siteConfig } from "@/config/site";
import { MessageSquare, Phone, ChevronUp, X, Info } from "lucide-react";

export function FloatingContactDock() {
  const [isExpanded, setIsExpanded] = useState(false);
  const dockRef = useRef<HTMLDivElement>(null);

  // Close on Escape key
  useEffect(() => {
    if (!isExpanded) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setIsExpanded(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isExpanded]);

  // Check if real telephone/WhatsApp numbers exist or if placeholders are used
  const hasValidPhone =
    siteConfig.phone &&
    !siteConfig.phone.includes("[") &&
    siteConfig.phone.length > 5;
  const hasValidWhatsApp =
    siteConfig.whatsappNumber &&
    !siteConfig.whatsappNumber.includes("[") &&
    siteConfig.whatsappNumber.length > 5;

  return (
    <aside
      ref={dockRef}
      className="fixed bottom-5 right-5 sm:bottom-8 sm:right-8 z-40 transition-all duration-300"
      aria-label="Studio Quick Contact Dock"
    >
      {isExpanded ? (
        <div className="w-72 sm:w-80 bg-[#242722] text-[#F4F1EA] border border-[#3E423B] rounded-xs shadow-dock p-5 animate-in fade-in slide-in-from-bottom-2 duration-200">
          
          {/* Header */}
          <div className="flex items-center justify-between border-b border-white/10 pb-3 mb-3">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#3E6B48] animate-pulse"></span>
              <span className="font-mono-tech text-xs tracking-wider text-[#D7C6AE] uppercase font-semibold">
                Studio Desk
              </span>
            </div>
            <button
              type="button"
              onClick={() => setIsExpanded(false)}
              className="p-2.5 sm:p-1 text-[#D9D5CB] hover:text-white rounded-xs focus:outline-none focus:ring-1 focus:ring-white"
              aria-label="Minimize contact dock"
            >
              <X className="w-6 h-6 sm:w-4 sm:h-4" />
            </button>
          </div>

          <p className="text-xs text-[#D9D5CB] leading-relaxed mb-4">
            Directly connect with our design team regarding residential or commercial scope.
          </p>

          {/* Actions */}
          <div className="space-y-2">
            {/* Phone Call Action */}
            {hasValidPhone ? (
              <a
                href={`tel:${siteConfig.phone}`}
                className="flex items-center justify-between p-2.5 bg-white/5 hover:bg-white/10 border border-white/10 rounded-xs text-xs transition-colors"
              >
                <div className="flex items-center gap-2">
                  <Phone className="w-3.5 h-3.5 text-[#D7C6AE]" />
                  <span>Call the studio</span>
                </div>
                <span className="font-mono-tech text-[11px] text-[#D7C6AE]">
                  {siteConfig.phone}
                </span>
              </a>
            ) : (
              <div className="flex items-center justify-between p-2.5 bg-white/5 border border-white/5 rounded-xs text-xs opacity-75">
                <div className="flex items-center gap-2">
                  <Phone className="w-3.5 h-3.5 text-[#989991]" />
                  <span className="text-[#989991]">Studio Phone</span>
                </div>
                <span className="font-mono-tech text-[10px] text-[#D7C6AE] bg-white/10 px-1.5 py-0.5 rounded">
                  Demo Placeholder
                </span>
              </div>
            )}

            {/* WhatsApp Chat Action */}
            {hasValidWhatsApp ? (
              <a
                href={`https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(
                  siteConfig.whatsappMessagePrefix
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between p-2.5 bg-[#3E6B48]/25 hover:bg-[#3E6B48]/40 border border-[#3E6B48]/50 rounded-xs text-xs transition-colors text-white"
              >
                <div className="flex items-center gap-2">
                  <MessageSquare className="w-3.5 h-3.5 text-[#3E6B48]" />
                  <span>WhatsApp Enquiry</span>
                </div>
                <span className="font-mono-tech text-[10px] bg-[#3E6B48] px-1.5 py-0.5 rounded">
                  Open Chat
                </span>
              </a>
            ) : (
              <div className="flex items-center justify-between p-2.5 bg-white/5 border border-white/5 rounded-xs text-xs opacity-75">
                <div className="flex items-center gap-2">
                  <MessageSquare className="w-3.5 h-3.5 text-[#989991]" />
                  <span className="text-[#989991]">WhatsApp Desk</span>
                </div>
                <span className="font-mono-tech text-[10px] text-[#D7C6AE] bg-white/10 px-1.5 py-0.5 rounded">
                  Demo Placeholder
                </span>
              </div>
            )}
          </div>

          {/* Safe demo note */}
          <div className="mt-4 pt-2.5 border-t border-white/10 flex items-start gap-1.5 text-[10px] text-[#989991]">
            <Info className="w-3 h-3 text-[#D7C6AE] shrink-0 mt-0.5" />
            <span>Configurable studio contacts. Safe demo mode active. Press Esc to close.</span>
          </div>
        </div>
      ) : (
        /* Minimized Pill Button */
        <button
          type="button"
          onClick={() => setIsExpanded(true)}
          className="group flex items-center gap-2.5 px-4 py-2.5 bg-[#242722] text-[#F4F1EA] text-xs font-mono-tech uppercase tracking-wider rounded-xs shadow-dock hover:bg-[#191B17] border border-[#3E423B] transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-[#292B27] focus:ring-offset-2"
          aria-expanded="false"
          aria-label="Open studio contact panel"
        >
          <span className="w-2 h-2 rounded-full bg-[#3E6B48]"></span>
          <span>LET&apos;S TALK</span>
          <ChevronUp className="w-3.5 h-3.5 text-[#D7C6AE] transition-transform group-hover:-translate-y-0.5" />
        </button>
      )}
    </aside>
  );
}
