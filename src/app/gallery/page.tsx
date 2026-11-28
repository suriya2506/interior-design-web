"use client";

import React, { useState } from "react";
import Link from "next/link";
import { projectsData } from "@/data/projects";
import { ProjectType } from "@/types/content";
import { ArrowUpRight } from "lucide-react";

export default function GalleryPage() {
  const [activeFilter, setActiveFilter] = useState<"All" | ProjectType>("All");

  const filteredProjects =
    activeFilter === "All"
      ? projectsData
      : projectsData.filter((p) => p.type === activeFilter);

  const filters: ("All" | ProjectType)[] = [
    "All",
    "Residential",
    "Commercial",
    "Details & Finishes",
  ];

  return (
    <div className="py-12 sm:py-20 max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 space-y-12">
      
      {/* Header */}
      <div className="max-w-3xl space-y-4">
        <span className="font-mono-tech text-xs tracking-widest text-[#80674F] uppercase font-semibold">
          Portfolio & Case Studies
        </span>
        <h1 className="font-serif-editorial text-4xl sm:text-6xl text-[#292B27] font-medium leading-tight">
          Selected Architecture & Spaces
        </h1>
        <p className="text-base sm:text-lg text-[#52544F] leading-relaxed">
          An illustrative index of residential sanctuaries, commercial workplaces, and custom architectural joinery studies.
        </p>
      </div>

      {/* Filter Chips */}
      <div className="flex flex-wrap items-center gap-2 border-b border-[#D9D5CB] pb-6">
        {filters.map((filter) => (
          <button
            key={filter}
            type="button"
            onClick={() => setActiveFilter(filter)}
            className={`px-4 py-2 text-xs font-mono-tech rounded-xs transition-colors ${
              activeFilter === filter
                ? "bg-[#242722] text-[#F4F1EA] font-semibold"
                : "bg-[#FBFAF7] border border-[#D9D5CB] text-[#74756E] hover:text-[#292B27]"
            }`}
          >
            {filter}
          </button>
        ))}
      </div>

      {/* Project Grid */}
      {filteredProjects.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProjects.map((project) => (
            <Link
              key={project.slug}
              href={`/projects/${project.slug}`}
              className="group bg-[#FBFAF7] border border-[#D9D5CB] hover:border-[#292B27] rounded-xs overflow-hidden transition-all shadow-subtle hover:shadow-card flex flex-col"
            >
              {/* Image Frame Placeholder */}
              <div className="relative h-64 bg-[#EAE6DE] flex items-center justify-center p-6 border-b border-[#D9D5CB] overflow-hidden">
                <img
                  src={project.coverImage}
                  alt={project.title}
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                {project.isIllustrative && (
                  <span className="absolute top-3 left-3 bg-[#242722] text-[#F4F1EA] font-mono-tech text-[10px] uppercase tracking-wider px-2 py-0.5 rounded-xs">
                    Illustrative Concept
                  </span>
                )}
              </div>

              {/* Card Meta */}
              <div className="p-6 space-y-3 flex-1 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between text-xs font-mono-tech text-[#80674F] mb-1">
                    <span>{project.type}</span>
                    <span>{project.style}</span>
                  </div>
                  <h2 className="font-serif-editorial text-2xl text-[#292B27] group-hover:text-[#80674F] transition-colors">
                    {project.title}
                  </h2>
                  <p className="text-xs text-[#74756E] leading-relaxed mt-2 line-clamp-2">
                    {project.summary}
                  </p>
                </div>

                <div className="pt-4 border-t border-[#EAE6DE] flex items-center justify-between text-xs font-medium text-[#292B27]">
                  <span>View Case Study</span>
                  <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </div>
              </div>
            </Link>
          ))}
        </div>
      ) : (
        /* Empty State */
        <div className="p-12 text-center bg-[#FBFAF7] border border-[#D9D5CB] rounded-xs space-y-3">
          <p className="font-serif-editorial text-xl text-[#292B27]">
            No projects found in this category.
          </p>
          <button
            type="button"
            onClick={() => setActiveFilter("All")}
            className="text-xs font-mono-tech text-[#80674F] underline underline-offset-4"
          >
            Reset filter to show all
          </button>
        </div>
      )}

    </div>
  );
}
