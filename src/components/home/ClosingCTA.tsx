import Link from "next/link";
import { siteConfig } from "@/config/site";
import { ArrowUpRight } from "lucide-react";

export function ClosingCTA() {
  return (
    <section className="py-20 sm:py-28 bg-[#242722] text-[#F4F1EA]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        <div className="max-w-4xl mx-auto text-center space-y-8">
          
          <div className="inline-flex items-center gap-2 font-mono-tech text-xs tracking-widest text-[#D7C6AE] uppercase border border-white/10 px-3 py-1 rounded-xs">
            <span>Next Steps &bull; Studio Consultation</span>
          </div>

          <h2 className="font-serif-editorial text-4xl sm:text-6xl lg:text-7xl font-medium tracking-tight leading-[1.08]">
            A more thoughtful space starts with a conversation.
          </h2>

          <p className="text-base sm:text-lg text-[#D9D5CB] max-w-2xl mx-auto font-normal leading-relaxed">
            Whether you are embarking on a bare-shell residence, a modular kitchen renovation, or acoustic commercial partitions, our architectural team is ready to listen.
          </p>

          <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href="#brief-builder"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-3 px-8 py-4 bg-[#F4F1EA] text-[#242722] text-sm font-semibold rounded-xs hover:bg-white transition-all shadow-md"
            >
              <span>Discuss your space</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>

            <Link
              href="/gallery"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 bg-transparent border border-white/20 text-[#F4F1EA] text-sm font-medium rounded-xs hover:bg-white/5 transition-colors"
            >
              <span>Explore portfolio</span>
            </Link>
          </div>

          <div className="pt-8 border-t border-white/10 flex flex-wrap items-center justify-center gap-6 text-xs font-mono-tech text-[#989991]">
            <span>{siteConfig.brandName}</span>
            <span>&bull;</span>
            <span>Location: {siteConfig.city}</span>
            <span>&bull;</span>
            <span>{siteConfig.hours}</span>
          </div>

        </div>
      </div>
    </section>
  );
}
