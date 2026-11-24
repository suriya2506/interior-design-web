import Link from "next/link";
import { siteConfig } from "@/config/site";
import { ArrowUpRight } from "lucide-react";

export function StudioNote() {
  return (
    <section className="py-16 sm:py-24 border-b border-[#D9D5CB] bg-[#FBFAF7]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        <div className="max-w-4xl mx-auto space-y-8 text-center sm:text-left">
          
          <div className="flex flex-col sm:flex-row items-center sm:items-baseline gap-3">
            <span className="font-mono-tech text-xs tracking-widest text-[#80674F] uppercase font-semibold">
              03 / A NOTE FROM THE STUDIO
            </span>
            <span className="hidden sm:inline w-1.5 h-1.5 rounded-full bg-[#80674F]"></span>
            <span className="font-mono-tech text-xs text-[#74756E]">
              {siteConfig.city}
            </span>
          </div>

          <h2 className="font-serif-editorial text-3xl sm:text-5xl lg:text-6xl font-medium text-[#292B27] leading-tight">
            Good interiors begin with a good conversation.
          </h2>

          <div className="space-y-6 text-base sm:text-lg text-[#52544F] leading-relaxed">
            <p>
              Before picking wall paint or drafting joinery elevations, we take the time to learn how you inhabit space. What frustrates you about your current kitchen layout? Which corner of the living room catches the quietest morning sun? What textures evoke genuine emotional stillness?
            </p>
            <p>
              An enduring home cannot be bought out of a catalog in a weekend. It requires listening, honest materials, and precise execution that respects your timeline and investment.
            </p>
          </div>

          <div className="pt-4 flex flex-wrap items-center justify-center sm:justify-start gap-6 text-xs font-mono-tech">
            <Link
              href="/studio"
              className="inline-flex items-center gap-2 text-[#292B27] hover:text-[#80674F] underline underline-offset-8 transition-colors"
            >
              <span>Read studio philosophy</span>
              <ArrowUpRight className="w-4 h-4 text-[#80674F]" />
            </Link>
            <Link
              href="/process"
              className="inline-flex items-center gap-2 text-[#292B27] hover:text-[#80674F] underline underline-offset-8 transition-colors"
            >
              <span>Explore four-stage process</span>
              <ArrowUpRight className="w-4 h-4 text-[#80674F]" />
            </Link>
          </div>

        </div>
      </div>
    </section>
  );
}
