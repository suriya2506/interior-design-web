"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { roomHotspotsData, RoomHotspot } from "@/data/hotspots";
import { ArrowUpRight, Sparkles, Check, ChevronLeft, ChevronRight } from "lucide-react";

export function DetailExplorer() {
  const [selectedHotspotId, setSelectedHotspotId] = useState<number>(1);
  const activeHotspot =
    roomHotspotsData.find((h) => h.id === selectedHotspotId) ||
    roomHotspotsData[0];

  // Keyboard navigation for pins
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (
        document.activeElement?.tagName === "INPUT" ||
        document.activeElement?.tagName === "TEXTAREA"
      ) {
        return;
      }

      if (e.key === "1") setSelectedHotspotId(1);
      if (e.key === "2") setSelectedHotspotId(2);
      if (e.key === "3") setSelectedHotspotId(3);
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  return (
    <section id="details" className="py-16 sm:py-24 border-b border-[#D9D5CB]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 space-y-12">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-[#D9D5CB] pb-8">
          <div className="max-w-3xl space-y-3">
            <span className="font-mono-tech text-xs tracking-widest text-[#80674F] uppercase font-semibold">
              The Details Make the Room
            </span>
            <h2 className="font-serif-editorial text-3xl sm:text-5xl lg:text-6xl font-medium text-[#292B27] leading-tight">
              Interactive Architectural Detail Explorer
            </h2>
            <p className="text-base sm:text-lg text-[#52544F] leading-relaxed">
              The enduring character of a home lives inside the millimeter decisions: how lighting washes a wall, how timber meets glass, and how storage disappears.
            </p>
          </div>

          <div className="flex items-center gap-2 text-xs font-mono-tech text-[#80674F] bg-[#EFE8DD] px-3 py-1.5 rounded-xs shrink-0">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Select Pins 01, 02, or 03</span>
          </div>
        </div>

        {/* Hotspot Explorer Visual Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Canvas with Interactive Hotspot Pins & Visual Highlighting */}
          <div className="lg:col-span-8 relative w-full h-80 sm:h-[440px] lg:h-[480px] bg-[#1F211D] rounded-xs border border-[#3E423B] overflow-hidden shadow-card">
            
            {/* Background Texture & Architectural Gradient */}
            <div className="absolute inset-0 bg-gradient-to-tr from-[#292B27]/80 via-[#80674F]/20 to-transparent"></div>
            
            {/* Architectural Interior Canvas Graphic */}
            <svg
              className="absolute inset-0 w-full h-full object-cover opacity-30"
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 800 500"
            >
              {/* Room perspective lines */}
              <line x1="0" y1="120" x2="320" y2="220" stroke="#D7C6AE" strokeWidth="1" strokeDasharray="3 3" />
              <line x1="800" y1="120" x2="480" y2="220" stroke="#D7C6AE" strokeWidth="1" strokeDasharray="3 3" />
              <rect x="180" y="240" width="440" height="220" fill="none" stroke="#D7C6AE" strokeWidth="1" opacity="0.4" />
            </svg>

            {/* Visual Focus Spotlight Box 1: Ceiling Cove (Active when Pin 1 is selected) */}
            <div
              className={`absolute top-[12%] left-[18%] w-[64%] h-[28%] rounded-xs border transition-all duration-500 pointer-events-none ${
                selectedHotspotId === 1
                  ? "border-[#D7C6AE] bg-[#D7C6AE]/15 shadow-[0_0_30px_rgba(215,198,174,0.3)] opacity-100"
                  : "border-transparent opacity-0"
              }`}
            >
              <span className="absolute -top-3 left-4 bg-[#242722] text-[#D7C6AE] font-mono-tech text-[9px] uppercase px-1.5 py-0.5 border border-[#D7C6AE]/40">
                Zone: Layered Indirect Lighting & Coves
              </span>
            </div>

            {/* Visual Focus Spotlight Box 2: Glass Partition (Active when Pin 2 is selected) */}
            <div
              className={`absolute top-[28%] right-[16%] w-[32%] h-[60%] rounded-xs border transition-all duration-500 pointer-events-none ${
                selectedHotspotId === 2
                  ? "border-[#D7C6AE] bg-[#80674F]/20 shadow-[0_0_30px_rgba(128,103,79,0.3)] opacity-100"
                  : "border-transparent opacity-0"
              }`}
            >
              <span className="absolute -top-3 right-4 bg-[#242722] text-[#D7C6AE] font-mono-tech text-[9px] uppercase px-1.5 py-0.5 border border-[#D7C6AE]/40">
                Zone: Fluted Acoustic Glass Screen
              </span>
            </div>

            {/* Visual Focus Spotlight Box 3: Concealed Storage (Active when Pin 3 is selected) */}
            <div
              className={`absolute bottom-[10%] left-[10%] w-[36%] h-[48%] rounded-xs border transition-all duration-500 pointer-events-none ${
                selectedHotspotId === 3
                  ? "border-[#D7C6AE] bg-[#FBFAF7]/15 shadow-[0_0_30px_rgba(251,250,247,0.3)] opacity-100"
                  : "border-transparent opacity-0"
              }`}
            >
              <span className="absolute -top-3 left-4 bg-[#242722] text-[#D7C6AE] font-mono-tech text-[9px] uppercase px-1.5 py-0.5 border border-[#D7C6AE]/40">
                Zone: Concealed Joinery Spine
              </span>
            </div>

            {/* Hotspot Pins (Percentage Positioned) */}
            {roomHotspotsData.map((hotspot) => {
              const isSelected = hotspot.id === selectedHotspotId;

              return (
                <button
                  key={hotspot.id}
                  type="button"
                  onClick={() => setSelectedHotspotId(hotspot.id)}
                  style={{ top: `${hotspot.top}%`, left: `${hotspot.left}%` }}
                  className="absolute -translate-x-1/2 -translate-y-1/2 group cursor-pointer focus:outline-none z-20"
                  aria-label={`Hotspot ${hotspot.label}: ${hotspot.title}`}
                  aria-pressed={isSelected}
                >
                  {/* Pulse ring for ambient attention */}
                  <span
                    className={`absolute -inset-2.5 rounded-full bg-[#D7C6AE]/50 transition-opacity ${
                      isSelected ? "opacity-100 animate-ping" : "opacity-0 group-hover:opacity-75"
                    }`}
                  />

                  {/* Pin Circle */}
                  <span
                    className={`relative flex items-center justify-center w-8 h-8 rounded-full font-mono-tech text-xs font-bold shadow-md transition-all duration-200 border-2 ${
                      isSelected
                        ? "bg-[#242722] text-[#F4F1EA] border-white scale-110 ring-2 ring-[#D7C6AE]"
                        : "bg-[#FBFAF7] text-[#292B27] border-[#80674F] hover:bg-[#F4F1EA]"
                    }`}
                  >
                    {hotspot.id}
                  </span>
                </button>
              );
            })}

            {/* Overlay hint */}
            <div className="absolute bottom-4 left-4 z-10 bg-[#242722]/90 backdrop-blur-sm text-white/90 font-mono-tech text-[10px] px-3 py-1.5 rounded-xs border border-white/10 flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-[#3E6B48]"></span>
              <span>Click pins 01, 02, or 03 to inspect construction details</span>
            </div>

          </div>

          {/* Right Detail Card (Synchronized with selected pin) */}
          <div className="lg:col-span-4 bg-[#FBFAF7] border border-[#D9D5CB] p-6 sm:p-8 rounded-xs space-y-6 shadow-subtle flex flex-col justify-between">
            <div className="space-y-4">
              <div className="flex items-center justify-between border-b border-[#EAE6DE] pb-3">
                <span className="font-mono-tech text-xs font-bold text-[#80674F]">
                  HOTSPOT {activeHotspot.label} / 03
                </span>
                <span className="text-[11px] font-mono-tech bg-[#EFE8DD] text-[#80674F] px-2 py-0.5 rounded-xs">
                  {activeHotspot.category}
                </span>
              </div>

              <h3 className="font-serif-editorial text-2xl text-[#292B27] font-medium leading-snug">
                {activeHotspot.title}
              </h3>

              <p className="text-sm text-[#74756E] leading-relaxed">
                {activeHotspot.description}
              </p>
            </div>

            <div className="pt-4 border-t border-[#EAE6DE] space-y-4">
              <Link
                href={activeHotspot.serviceLink}
                className="inline-flex items-center justify-between w-full p-3 bg-[#F4F1EA] hover:bg-[#F2EFE8] border border-[#D9D5CB] rounded-xs text-xs font-medium text-[#292B27] transition-colors"
              >
                <span>{activeHotspot.serviceTitle}</span>
                <ArrowUpRight className="w-4 h-4 text-[#80674F]" />
              </Link>

              {/* Mobile Parallel Selector Pills */}
              <div className="pt-2">
                <span className="font-mono-tech text-[10px] uppercase tracking-wider text-[#74756E] block mb-2">
                  Select Detail Pin:
                </span>
                <div className="grid grid-cols-3 gap-2">
                  {roomHotspotsData.map((h) => (
                    <button
                      key={h.id}
                      type="button"
                      onClick={() => setSelectedHotspotId(h.id)}
                      className={`py-2 px-2 text-xs font-mono-tech rounded-xs text-center border transition-all ${
                        selectedHotspotId === h.id
                          ? "bg-[#242722] text-[#F4F1EA] border-[#242722] font-semibold shadow-sm"
                          : "bg-[#FBFAF7] text-[#74756E] border-[#D9D5CB] hover:bg-[#F2EFE8]"
                      }`}
                      aria-label={`Select detail hotspot ${h.id}`}
                    >
                      Detail {h.id}
                    </button>
                  ))}
                </div>
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
