import Link from "next/link";
import { processSteps } from "@/data/process";
import { ArrowUpRight, CheckCircle2 } from "lucide-react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Design Process & Methodology",
  description: "A transparent four-stage methodology: Listen, Explore, Define, Create.",
};

export default function ProcessPage() {
  return (
    <div className="py-12 sm:py-20 max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 space-y-20">
      
      {/* Header */}
      <div className="max-w-3xl space-y-4">
        <span className="font-mono-tech text-xs tracking-widest text-[#80674F] uppercase font-semibold">
          Methodology & Delivery
        </span>
        <h1 className="font-serif-editorial text-4xl sm:text-6xl text-[#292B27] font-medium leading-tight">
          From Idea to Physical Reality
        </h1>
        <p className="text-base sm:text-lg text-[#52544F] leading-relaxed">
          Good interiors begin with a good conversation. We structure projects into four sequential phases, providing complete clarity on design milestones and construction deliverables.
        </p>
      </div>

      {/* 4 Phases Detailed Flow */}
      <div className="space-y-12">
        {processSteps.map((step) => (
          <div
            key={step.step}
            className="bg-[#FBFAF7] border border-[#D9D5CB] p-8 sm:p-12 rounded-xs shadow-subtle grid grid-cols-1 lg:grid-cols-12 gap-8 items-start"
          >
            {/* Step Number Badge */}
            <div className="lg:col-span-3 space-y-2">
              <span className="font-mono-tech text-xs font-bold text-[#80674F] tracking-widest uppercase">
                {step.number}
              </span>
              <h2 className="font-serif-editorial text-3xl sm:text-4xl text-[#292B27] font-medium">
                {step.title}
              </h2>
              <p className="text-xs font-mono-tech text-[#74756E]">
                {step.tagline}
              </p>
            </div>

            {/* Step Description */}
            <div className="lg:col-span-5 space-y-4 text-sm text-[#52544F] leading-relaxed">
              <p>{step.description}</p>
            </div>

            {/* What Client Prepares */}
            <div className="lg:col-span-4 bg-[#F4F1EA] border border-[#D9D5CB] p-5 rounded-xs space-y-3">
              <span className="font-mono-tech text-xs uppercase tracking-wider text-[#80674F] font-semibold block">
                What We Align On:
              </span>
              <ul className="space-y-2 text-xs text-[#52544F]">
                {step.whatClientPrepares.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#3E6B48] shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </div>

      {/* Conversion Banner */}
      <div className="bg-[#242722] text-[#F4F1EA] p-8 sm:p-14 rounded-xs border border-[#3E423B] flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
        <div className="space-y-2 max-w-xl">
          <h3 className="font-serif-editorial text-2xl sm:text-3xl font-medium">
            Ready to initiate Phase 01?
          </h3>
          <p className="text-xs sm:text-sm text-[#D9D5CB] leading-relaxed">
            Share your property type, approximate dimensions, and preferred timeline through our interactive brief builder.
          </p>
        </div>
        <Link
          href="/contact#brief"
          className="px-6 py-3.5 bg-[#F4F1EA] text-[#242722] text-xs font-semibold rounded-xs hover:bg-[#FBFAF7] transition-colors shrink-0"
        >
          Prepare Your Brief
        </Link>
      </div>

    </div>
  );
}
