"use client";

import React, { useState, useRef } from "react";
import Link from "next/link";
import { servicesData } from "@/data/services";
import { ServiceCategory } from "@/types/content";
import { Plus, Minus, ArrowUpRight } from "lucide-react";

export function ServicesAccordion() {
  const categories: ServiceCategory[] = [
    "Spaces for living",
    "Spaces for working",
    "Details that finish it",
  ];

  // Default first category open
  const [openCategory, setOpenCategory] = useState<ServiceCategory | null>(
    "Spaces for living"
  );

  const headerRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const toggleCategory = (cat: ServiceCategory) => {
    setOpenCategory((current) => (current === cat ? null : cat));
  };

  // Keyboard navigation across accordion headers
  const handleKeyDown = (e: React.KeyboardEvent, index: number) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      const nextIndex = (index + 1) % categories.length;
      headerRefs.current[nextIndex]?.focus();
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      const prevIndex = (index - 1 + categories.length) % categories.length;
      headerRefs.current[prevIndex]?.focus();
    }
  };

  return (
    <section id="practice" className="py-16 sm:py-24 border-b border-[#D9D5CB]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 space-y-12">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-[#D9D5CB] pb-8">
          <div className="max-w-3xl space-y-3">
            <span className="font-mono-tech text-xs tracking-widest text-[#80674F] uppercase font-semibold">
              02 / OUR PRACTICE
            </span>
            <h2 className="font-serif-editorial text-3xl sm:text-5xl lg:text-6xl font-medium text-[#292B27] leading-tight">
              Twelve Specialized Disciplines
            </h2>
            <p className="text-base sm:text-lg text-[#52544F] leading-relaxed">
              One practice, three cohesive architectural pillars. From complete turnkey residences to acoustic glass engineering and circadian lighting schemes.
            </p>
          </div>

          <Link
            href="/services"
            className="inline-flex items-center gap-2 text-xs font-mono-tech uppercase tracking-wider text-[#292B27] hover:text-[#80674F] underline underline-offset-8 transition-colors shrink-0"
          >
            <span>Overview all disciplines</span>
            <ArrowUpRight className="w-4 h-4" />
          </Link>
        </div>

        {/* Accordion Pillars */}
        <div className="bg-[#FBFAF7] border border-[#D9D5CB] rounded-xs divide-y divide-[#D9D5CB] shadow-subtle">
          {categories.map((category, idx) => {
            const isOpen = openCategory === category;
            const categoryServices = servicesData.filter(
              (s) => s.category === category
            );

            return (
              <div key={category} className="transition-colors">
                
                {/* Accordion Trigger Header */}
                <button
                  type="button"
                  ref={(el) => {
                    headerRefs.current[idx] = el;
                  }}
                  onClick={() => toggleCategory(category)}
                  onKeyDown={(e) => handleKeyDown(e, idx)}
                  className="w-full p-6 sm:p-8 flex items-center justify-between text-left hover:bg-[#F2EFE8] transition-colors focus:outline-none focus:ring-2 focus:ring-[#292B27] focus:ring-inset"
                  aria-expanded={isOpen}
                  aria-controls={`panel-${idx}`}
                  id={`header-${idx}`}
                >
                  <div className="flex items-center gap-4 sm:gap-6">
                    <span className="font-mono-tech text-sm sm:text-base font-bold text-[#80674F]">
                      0{idx + 1} /
                    </span>
                    <div>
                      <h3 className="font-serif-editorial text-2xl sm:text-3xl text-[#292B27] font-medium">
                        {category}
                      </h3>
                      <span className="font-mono-tech text-xs text-[#74756E] block sm:inline sm:ml-2">
                        {categoryServices.length} Disciplines
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <span className="hidden sm:inline-block font-mono-tech text-xs text-[#74756E]">
                      {isOpen ? "Collapse" : "Explore"}
                    </span>
                    <div className="w-8 h-8 rounded-full border border-[#D9D5CB] flex items-center justify-center bg-[#F4F1EA] text-[#292B27]">
                      {isOpen ? (
                        <Minus className="w-4 h-4" />
                      ) : (
                        <Plus className="w-4 h-4" />
                      )}
                    </div>
                  </div>
                </button>

                {/* Accordion Content Grid */}
                {isOpen && (
                  <div
                    id={`panel-${idx}`}
                    role="region"
                    aria-labelledby={`header-${idx}`}
                    className="p-6 sm:p-8 pt-2 sm:pt-4 bg-[#F4F1EA]/60 border-t border-[#EAE6DE] animate-in fade-in slide-in-from-top-1 duration-200"
                  >
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                      {categoryServices.map((service) => (
                        <Link
                          key={service.slug}
                          href={`/services/${service.slug}`}
                          className="group p-5 bg-[#FBFAF7] border border-[#D9D5CB] hover:border-[#292B27] rounded-xs transition-all shadow-subtle hover:shadow-card flex flex-col justify-between space-y-4"
                        >
                          <div className="space-y-2">
                            <span className="font-mono-tech text-[10px] text-[#80674F] uppercase tracking-wider block">
                              Service Detail
                            </span>
                            <h4 className="font-serif-editorial text-xl text-[#292B27] group-hover:text-[#80674F] transition-colors leading-snug">
                              {service.title}
                            </h4>
                            <p className="text-xs text-[#74756E] leading-relaxed line-clamp-3">
                              {service.shortDescription}
                            </p>
                          </div>

                          <div className="pt-2 flex items-center justify-between text-xs font-medium text-[#292B27]">
                            <span>View scope</span>
                            <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 text-[#80674F]" />
                          </div>
                        </Link>
                      ))}
                    </div>
                  </div>
                )}

              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
