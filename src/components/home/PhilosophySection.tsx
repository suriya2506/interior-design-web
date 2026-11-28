import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export function PhilosophySection() {
  return (
    <section id="philosophy" className="py-16 sm:py-24 border-b border-[#D9D5CB]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 space-y-16">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-[#D9D5CB] pb-8">
          <div className="max-w-3xl space-y-3">
            <span className="font-mono-tech text-xs tracking-widest text-[#80674F] uppercase font-semibold">
              01 / THE WAY WE SEE IT
            </span>
            <h2 className="font-serif-editorial text-3xl sm:text-5xl lg:text-6xl font-medium text-[#292B27] leading-tight">
              Interiors shaped around the way people live, work and gather.
            </h2>
          </div>

          <Link
            href="/gallery"
            className="inline-flex items-center gap-2 text-xs font-mono-tech uppercase tracking-wider text-[#292B27] hover:text-[#80674F] underline underline-offset-8 transition-colors shrink-0"
          >
            <span>Enter the gallery</span>
            <ArrowUpRight className="w-4 h-4" />
          </Link>
        </div>

        {/* Philosophy Core Statement */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <p className="text-base sm:text-lg text-[#292B27] leading-relaxed md:col-span-2 font-normal">
            We do not believe in disposable trends or showpiece rooms designed solely for photography. True architectural luxury lies in acoustic quietness, daylight that glides across lime plaster without glare, and storage that discreetly absorbs the paraphernalia of daily living.
          </p>
          <div className="p-6 bg-[#FBFAF7] border border-[#D9D5CB] rounded-xs space-y-2 text-xs text-[#74756E]">
            <div className="font-mono-tech uppercase tracking-wider text-[#80674F] font-semibold">
              Design Tenet
            </div>
            <p>
              &ldquo;Simplicity is not the absence of clutter; it is the presence of intention.&rdquo;
            </p>
          </div>
        </div>

        {/* Two Large Visual Entry Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          
          {/* Entry Card 1: Residential Warmth */}
          <Link
            href="/gallery"
            className="group bg-[#FBFAF7] border border-[#D9D5CB] hover:border-[#292B27] rounded-xs overflow-hidden transition-all duration-300 shadow-subtle hover:shadow-card flex flex-col justify-between"
          >
            <div className="relative h-72 sm:h-80 bg-[#EAE6DE] p-8 flex flex-col justify-between overflow-hidden border-b border-[#D9D5CB]">
              <div className="flex items-center justify-between z-10">
                <span className="font-mono-tech text-xs uppercase tracking-wider bg-[#242722] text-[#F4F1EA] px-2.5 py-1 rounded-xs">
                  Residential Living
                </span>
                <span className="font-mono-tech text-xs text-[#74756E]">
                  Sanctuary Focus
                </span>
              </div>

              {/* Residential Interior Photography */}
              <img
                src="/images/services/home-interiors.jpg"
                alt="Tactile European Oak & Linen Living Pavilion"
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/30" />

              <div className="z-10 flex items-center justify-between text-xs font-mono-tech text-[#52544F]">
                <span>Acoustic Quietness</span>
                <span>Circadian Daylight</span>
              </div>
            </div>

            <div className="p-8 space-y-4">
              <h3 className="font-serif-editorial text-2xl sm:text-3xl text-[#292B27] group-hover:text-[#80674F] transition-colors">
                Everyday Living & Emotional Ease
              </h3>
              <p className="text-sm text-[#74756E] leading-relaxed">
                Private residences designed around intuitive routines: unhurried kitchen breakfasts, quiet book alcoves, and bedrooms that promote deep restorative sleep.
              </p>
              <div className="pt-2 flex items-center gap-2 text-xs font-medium text-[#292B27] group-hover:gap-3 transition-all">
                <span>Explore Residential Gallery</span>
                <ArrowUpRight className="w-4 h-4 text-[#80674F]" />
              </div>
            </div>
          </Link>

          {/* Entry Card 2: Light, Texture & Commercial */}
          <Link
            href="/gallery"
            className="group bg-[#FBFAF7] border border-[#D9D5CB] hover:border-[#292B27] rounded-xs overflow-hidden transition-all duration-300 shadow-subtle hover:shadow-card flex flex-col justify-between"
          >
            <div className="relative h-72 sm:h-80 bg-[#EAE6DE] p-8 flex flex-col justify-between overflow-hidden border-b border-[#D9D5CB]">
              <div className="flex items-center justify-between z-10">
                <span className="font-mono-tech text-xs uppercase tracking-wider bg-[#242722] text-[#F4F1EA] px-2.5 py-1 rounded-xs">
                  Commercial & Workspaces
                </span>
                <span className="font-mono-tech text-xs text-[#74756E]">
                  Productivity Focus
                </span>
              </div>

              {/* Commercial Interior Photography */}
              <img
                src="/images/services/glass-partitions.jpg"
                alt="Acoustic Glass Partitions & Blackened Aluminium Studio"
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/30" />

              <div className="z-10 flex items-center justify-between text-xs font-mono-tech text-[#52544F]">
                <span>Acoustic Isolation</span>
                <span>Daylight Penetration</span>
              </div>
            </div>

            <div className="p-8 space-y-4">
              <h3 className="font-serif-editorial text-2xl sm:text-3xl text-[#292B27] group-hover:text-[#80674F] transition-colors">
                Light, Structure & Workplace Character
              </h3>
              <p className="text-sm text-[#74756E] leading-relaxed">
                Commercial offices, boutique showrooms, and creative studios where architectural glass dividers and integrated joinery foster focused concentration and collaboration.
              </p>
              <div className="pt-2 flex items-center gap-2 text-xs font-medium text-[#292B27] group-hover:gap-3 transition-all">
                <span>Explore Commercial Portfolio</span>
                <ArrowUpRight className="w-4 h-4 text-[#80674F]" />
              </div>
            </div>
          </Link>

        </div>

      </div>
    </section>
  );
}
