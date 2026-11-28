import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { projectsData } from "@/data/projects";

export function CaseStudyStory() {
  const sampleProject = projectsData[0]; // Light-Wells Penthouse

  return (
    <section className="py-16 sm:py-24 border-b border-[#D9D5CB]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 space-y-12">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-[#D9D5CB] pb-8">
          <div className="max-w-3xl space-y-3">
            <div className="flex items-center gap-3">
              <span className="font-mono-tech text-xs tracking-widest text-[#80674F] uppercase font-semibold">
                From Brief to Design
              </span>
              <span className="w-1.5 h-1.5 rounded-full bg-[#80674F]"></span>
              <span className="bg-[#242722] text-[#F4F1EA] font-mono-tech text-[10px] uppercase tracking-wider px-2 py-0.5 rounded-xs">
                Illustrative Concept
              </span>
            </div>
            <h2 className="font-serif-editorial text-3xl sm:text-5xl lg:text-6xl font-medium text-[#292B27] leading-tight">
              {sampleProject.title}
            </h2>
            <p className="text-base sm:text-lg text-[#52544F] leading-relaxed">
              {sampleProject.summary}
            </p>
          </div>

          <Link
            href={`/projects/${sampleProject.slug}`}
            className="inline-flex items-center gap-2 text-xs font-mono-tech uppercase tracking-wider text-[#292B27] hover:text-[#80674F] underline underline-offset-8 transition-colors shrink-0"
          >
            <span>Full case study story</span>
            <ArrowUpRight className="w-4 h-4" />
          </Link>
        </div>

        {/* Feature Visual Frame */}
        <div className="relative w-full h-80 sm:h-96 lg:h-[460px] bg-[#EAE6DE] rounded-xs border border-[#D9D5CB] overflow-hidden flex items-center justify-center shadow-card">
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent z-0"></div>
          
          <img
            src="/images/projects/light-wells-1.jpg"
            alt="The Light-Wells Penthouse Living Pavilion Perspective"
            className="absolute inset-0 w-full h-full object-cover"
          />

          <div className="absolute bottom-6 left-6 right-6 z-10 flex flex-col sm:flex-row sm:items-end justify-between gap-4 text-white">
            <div>
              <span className="font-mono-tech text-xs text-[#D7C6AE] uppercase tracking-widest block mb-1">
                DEMO PROJECT SPECIFICATION
              </span>
              <div className="font-serif-editorial text-2xl">
                2,400 sq.ft Residential Architecture &bull; {sampleProject.locationLabel}
              </div>
            </div>
            <span className="font-mono-tech text-xs text-white/80 bg-white/10 px-3 py-1 rounded-xs backdrop-blur-sm">
              Style: {sampleProject.style}
            </span>
          </div>
        </div>

        {/* 3-Column Narrative: The Brief, The Approach, The Details */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-4">
          
          {/* 01 The Brief */}
          <div className="bg-[#FBFAF7] border border-[#D9D5CB] p-6 sm:p-8 rounded-xs space-y-4 shadow-subtle flex flex-col justify-between">
            <div className="space-y-3">
              <span className="font-mono-tech text-xs uppercase tracking-wider text-[#80674F] font-semibold block">
                01 / The Brief
              </span>
              <h3 className="font-serif-editorial text-2xl text-[#292B27] font-medium">
                Acoustic Retreat & Daylight
              </h3>
              <p className="text-sm text-[#74756E] leading-relaxed">
                {sampleProject.brief}
              </p>
            </div>
            <div className="pt-4 border-t border-[#EAE6DE] text-[11px] font-mono-tech text-[#80674F]">
              Phase: Discovery & Client Inhabitation Study
            </div>
          </div>

          {/* 02 The Approach */}
          <div className="bg-[#FBFAF7] border border-[#D9D5CB] p-6 sm:p-8 rounded-xs space-y-4 shadow-subtle flex flex-col justify-between">
            <div className="space-y-3">
              <span className="font-mono-tech text-xs uppercase tracking-wider text-[#80674F] font-semibold block">
                02 / The Approach
              </span>
              <h3 className="font-serif-editorial text-2xl text-[#292B27] font-medium">
                The Central Walnut Spine
              </h3>
              <p className="text-sm text-[#74756E] leading-relaxed">
                {sampleProject.approach}
              </p>
            </div>
            <div className="pt-4 border-t border-[#EAE6DE] text-[11px] font-mono-tech text-[#80674F]">
              Phase: Spatial Layout & Joinery Optimization
            </div>
          </div>

          {/* 03 The Details */}
          <div className="bg-[#FBFAF7] border border-[#D9D5CB] p-6 sm:p-8 rounded-xs space-y-4 shadow-subtle flex flex-col justify-between">
            <div className="space-y-3">
              <span className="font-mono-tech text-xs uppercase tracking-wider text-[#80674F] font-semibold block">
                03 / The Details
              </span>
              <h3 className="font-serif-editorial text-2xl text-[#292B27] font-medium">
                Low-Sheen Plaster & Coves
              </h3>
              <p className="text-sm text-[#74756E] leading-relaxed">
                {sampleProject.details}
              </p>
            </div>
            <div className="pt-4 border-t border-[#EAE6DE] text-[11px] font-mono-tech text-[#80674F]">
              Phase: Turnkey Artisan Installation
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
