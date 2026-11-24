"use client";

import React, { useState, useRef } from "react";
import { homeFAQs } from "@/data/faqs";
import { Plus, Minus } from "lucide-react";

export function FAQ() {
  const [openId, setOpenId] = useState<string | null>("faq-location");
  const buttonRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const toggle = (id: string) => {
    setOpenId((current) => (current === id ? null : id));
  };

  const handleKeyDown = (e: React.KeyboardEvent, index: number) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      const nextIndex = (index + 1) % homeFAQs.length;
      buttonRefs.current[nextIndex]?.focus();
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      const prevIndex = (index - 1 + homeFAQs.length) % homeFAQs.length;
      buttonRefs.current[prevIndex]?.focus();
    }
  };

  return (
    <section id="faq" className="py-16 sm:py-24 border-b border-[#D9D5CB]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 space-y-12">
        
        {/* Header */}
        <div className="max-w-3xl space-y-3 border-b border-[#D9D5CB] pb-8">
          <span className="font-mono-tech text-xs tracking-widest text-[#80674F] uppercase font-semibold">
            Before We Begin
          </span>
          <h2 className="font-serif-editorial text-3xl sm:text-5xl lg:text-6xl font-medium text-[#292B27] leading-tight">
            Frequently Discussed Questions
          </h2>
          <p className="text-base sm:text-lg text-[#52544F] leading-relaxed">
            Clear clarity on studio visits, single-room scopes, quotation documentation, and site timelines.
          </p>
        </div>

        {/* Accordion List */}
        <div className="max-w-4xl mx-auto bg-[#FBFAF7] border border-[#D9D5CB] rounded-xs divide-y divide-[#D9D5CB] shadow-subtle">
          {homeFAQs.map((faq, idx) => {
            const isOpen = openId === faq.id;

            return (
              <div key={faq.id} className="transition-colors">
                <button
                  type="button"
                  ref={(el) => {
                    buttonRefs.current[idx] = el;
                  }}
                  onClick={() => toggle(faq.id)}
                  onKeyDown={(e) => handleKeyDown(e, idx)}
                  className="w-full p-6 sm:p-8 flex items-center justify-between text-left hover:bg-[#F2EFE8] transition-colors focus:outline-none focus:ring-2 focus:ring-[#292B27] focus:ring-inset"
                  aria-expanded={isOpen}
                  aria-controls={`faq-answer-${idx}`}
                  id={`faq-question-${idx}`}
                >
                  <span className="font-serif-editorial text-xl sm:text-2xl text-[#292B27] font-medium pr-4">
                    {faq.question}
                  </span>
                  <div className="w-8 h-8 rounded-full border border-[#D9D5CB] flex items-center justify-center bg-[#F4F1EA] text-[#292B27] shrink-0">
                    {isOpen ? (
                      <Minus className="w-4 h-4" />
                    ) : (
                      <Plus className="w-4 h-4" />
                    )}
                  </div>
                </button>

                {isOpen && (
                  <div
                    id={`faq-answer-${idx}`}
                    role="region"
                    aria-labelledby={`faq-question-${idx}`}
                    className="px-6 pb-8 sm:px-8 pt-0 text-sm text-[#52544F] leading-relaxed animate-in fade-in duration-200"
                  >
                    <p className="pt-2 border-t border-[#EAE6DE]">{faq.answer}</p>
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
