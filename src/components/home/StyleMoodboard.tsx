"use client";

import React, { useState } from "react";
import { styleDirections } from "@/data/styles";
import { StyleDirection } from "@/types/content";
import { Check } from "lucide-react";

interface StyleMoodboardProps {
  selectedStyleId?: string;
  onStyleChange?: (styleId: string) => void;
}

export function StyleMoodboard({
  selectedStyleId: propStyleId,
  onStyleChange,
}: StyleMoodboardProps) {
  const [internalStyleId, setInternalStyleId] = useState<string>("warm-minimal");
  
  const currentId = propStyleId || internalStyleId;
  const activeStyle =
    styleDirections.find((s) => s.id === currentId) || styleDirections[0];

  const handleSelect = (id: string) => {
    setInternalStyleId(id);
    if (onStyleChange) {
      onStyleChange(id);
    }
  };

  return (
    <section id="moodboard" className="py-16 sm:py-24 border-b border-[#D9D5CB]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 space-y-12">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-[#D9D5CB] pb-8">
          <div className="max-w-3xl space-y-3">
            <span className="font-mono-tech text-xs tracking-widest text-[#80674F] uppercase font-semibold">
              Find Your Starting Point
            </span>
            <h2 className="font-serif-editorial text-3xl sm:text-5xl lg:text-6xl font-medium text-[#292B27] leading-tight">
              Curated Style Directions & Moodboards
            </h2>
            <p className="text-base sm:text-lg text-[#52544F] leading-relaxed">
              Every interior project begins with a distinct atmospheric mood. Select a direction below to preview tactile materials, wood grains, and stone palettes.
            </p>
          </div>

          <div className="text-xs font-mono-tech text-[#80674F] bg-[#EFE8DD] border border-[#D9D5CB] p-3 rounded-xs max-w-xs shrink-0 flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[#80674F]"></span>
            <span>Synchronized with your project brief</span>
          </div>
        </div>

        {/* Style Selector Tabs */}
        <div className="flex flex-wrap gap-2.5 border-b border-[#D9D5CB] pb-4">
          {styleDirections.map((style) => {
            const isSelected = style.id === currentId;

            return (
              <button
                key={style.id}
                type="button"
                onClick={() => handleSelect(style.id)}
                className={`px-5 py-3 text-xs font-mono-tech uppercase tracking-wider rounded-xs transition-all flex items-center gap-2.5 border ${
                  isSelected
                    ? "bg-[#242722] text-[#F4F1EA] border-[#242722] font-semibold shadow-sm ring-1 ring-[#242722]"
                    : "bg-[#FBFAF7] text-[#74756E] border-[#D9D5CB] hover:bg-[#F2EFE8] hover:text-[#292B27]"
                }`}
                aria-pressed={isSelected}
                aria-label={`Select style ${style.label}`}
              >
                {isSelected && <Check className="w-3.5 h-3.5 text-[#D7C6AE]" />}
                <span>{style.label}</span>
              </button>
            );
          })}
        </div>

        {/* Dynamic Material Moodboard Surface */}
        <div className="bg-[#FBFAF7] border border-[#D9D5CB] p-8 sm:p-12 rounded-xs shadow-card space-y-10">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-8 space-y-4">
              <div className="flex items-center gap-3">
                <span className="font-mono-tech text-xs tracking-widest text-[#80674F] uppercase font-semibold">
                  Aesthetic Mood
                </span>
                <span className="w-1.5 h-1.5 rounded-full bg-[#80674F]"></span>
                <span className="font-serif-editorial text-2xl text-[#292B27] font-medium">
                  {activeStyle.label}
                </span>
              </div>
              <p className="text-base text-[#52544F] leading-relaxed max-w-2xl">
                {activeStyle.description}
              </p>
            </div>

            {/* Architectural Material Tags */}
            <div className="lg:col-span-4 space-y-3">
              <span className="font-mono-tech text-xs uppercase tracking-wider text-[#74756E] block font-semibold">
                Signature Material Palette:
              </span>
              <div className="flex flex-wrap gap-2">
                {activeStyle.materials.map((mat, i) => (
                  <span
                    key={i}
                    className="font-mono-tech text-xs bg-[#F4F1EA] text-[#292B27] border border-[#D9D5CB] px-3 py-1.5 rounded-xs"
                  >
                    {mat}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* 3 Tactile Material Swatch Tiles */}
          <div className="pt-6 border-t border-[#EAE6DE] space-y-4">
            <span className="font-mono-tech text-xs uppercase tracking-wider text-[#74756E] font-semibold block">
              Core Tactile Swatches
            </span>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              {activeStyle.swatches.map((swatch, idx) => (
                <div
                  key={idx}
                  className="bg-[#F4F1EA] border border-[#D9D5CB] p-5 rounded-xs space-y-4 shadow-subtle flex flex-col justify-between"
                >
                  {/* Swatch Color Frame with Tactile Subtle Gradient / Texture Overlay */}
                  <div
                    className="relative w-full h-24 rounded-xs border border-black/10 shadow-inner overflow-hidden flex items-end p-2.5"
                    style={{ backgroundColor: swatch.color }}
                  >
                    {/* Subtle Texture Sheen */}
                    <div className="absolute inset-0 bg-gradient-to-tr from-black/20 via-transparent to-white/10 pointer-events-none" />
                    <span className="relative z-10 font-mono-tech text-[10px] text-white/90 bg-black/40 backdrop-blur-sm px-1.5 py-0.5 rounded-xs">
                      {swatch.color}
                    </span>
                  </div>

                  <div className="space-y-1">
                    <div className="flex items-center justify-between">
                      <span className="font-medium text-sm text-[#292B27]">
                        {swatch.name}
                      </span>
                    </div>
                    <p className="text-xs text-[#74756E]">{swatch.role}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Physical Sample Note */}
            <p className="text-xs font-mono-tech text-[#74756E] italic pt-2">
              Note: Screen rendering of timber grain and travertine is illustrative. Physical material boards are reviewed on site prior to construction sign-off.
            </p>
          </div>

        </div>

      </div>
    </section>
  );
}
