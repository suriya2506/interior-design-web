import Link from "next/link";
import { processSteps } from "@/data/process";
import { ArrowUpRight } from "lucide-react";

export function ProcessOverview() {
  return (
    <section className="py-16 sm:py-24 border-b border-[#D9D5CB]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 space-y-12">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-[#D9D5CB] pb-8">
          <div className="max-w-3xl space-y-3">
            <span className="font-mono-tech text-xs tracking-widest text-[#80674F] uppercase font-semibold">
              From Idea to Interior
            </span>
            <h2 className="font-serif-editorial text-3xl sm:text-5xl lg:text-6xl font-medium text-[#292B27] leading-tight">
              A Disciplined Four-Stage Method
            </h2>
            <p className="text-base sm:text-lg text-[#52544F] leading-relaxed">
              We remove ambiguity from interior contracting through structured stages and transparent documentation.
            </p>
          </div>

          <Link
            href="/process"
            className="inline-flex items-center gap-2 text-xs font-mono-tech uppercase tracking-wider text-[#292B27] hover:text-[#80674F] underline underline-offset-8 transition-colors shrink-0"
          >
            <span>Read full methodology</span>
            <ArrowUpRight className="w-4 h-4" />
          </Link>
        </div>

        {/* 4 Process Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {processSteps.map((step) => (
            <div
              key={step.step}
              className="bg-[#FBFAF7] border border-[#D9D5CB] p-6 sm:p-8 rounded-xs space-y-4 shadow-subtle hover:border-[#292B27] transition-all flex flex-col justify-between"
            >
              <div className="space-y-3">
                <span className="font-mono-tech text-xs font-bold text-[#80674F]">
                  PHASE {step.step}
                </span>
                <h3 className="font-serif-editorial text-2xl text-[#292B27] font-medium">
                  {step.title}
                </h3>
                <p className="text-xs text-[#74756E] leading-relaxed">
                  {step.description}
                </p>
              </div>

              <div className="pt-4 border-t border-[#EAE6DE] font-mono-tech text-[11px] text-[#52544F]">
                {step.tagline}
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
