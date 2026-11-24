import Link from "next/link";
import { articlesData } from "@/data/articles";
import { ArrowUpRight } from "lucide-react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "The Notebook & Journal",
  description: "Architectural insights, material guides, and lighting notes from FORMA Studio.",
};

export default function JournalPage() {
  return (
    <div className="py-12 sm:py-20 max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 space-y-16">
      
      {/* Header */}
      <div className="max-w-3xl space-y-4">
        <span className="font-mono-tech text-xs tracking-widest text-[#80674F] uppercase font-semibold">
          04 / THE NOTEBOOK
        </span>
        <h1 className="font-serif-editorial text-4xl sm:text-6xl text-[#292B27] font-medium leading-tight">
          Notes on Space, Light & Materials
        </h1>
        <p className="text-base sm:text-lg text-[#52544F] leading-relaxed">
          Observations from our drafting tables, material explorations, and site installations.
        </p>
      </div>

      {/* Article Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {articlesData.map((article, idx) => (
          <Link
            key={article.slug}
            href={`/journal/${article.slug}`}
            className="group bg-[#FBFAF7] border border-[#D9D5CB] hover:border-[#292B27] rounded-xs p-6 flex flex-col justify-between space-y-6 shadow-subtle hover:shadow-card transition-all"
          >
            {/* Visual Frame */}
            <div className="relative h-48 bg-[#EAE6DE] rounded-xs flex items-center justify-center border border-[#D9D5CB] overflow-hidden">
              <span className="font-mono-tech text-xs text-[#74756E] text-center px-4">
                [{article.title} &bull; Image Frame]
              </span>
            </div>

            <div className="space-y-3 flex-1 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between text-xs font-mono-tech text-[#80674F] mb-1">
                  <span>0{idx + 1} / {article.category}</span>
                  <span className="text-[#74756E]">{article.readingTime}</span>
                </div>
                <h2 className="font-serif-editorial text-2xl text-[#292B27] group-hover:text-[#80674F] transition-colors leading-snug">
                  {article.title}
                </h2>
                <p className="text-xs text-[#74756E] leading-relaxed mt-2 line-clamp-3">
                  {article.excerpt}
                </p>
              </div>

              <div className="pt-4 border-t border-[#EAE6DE] flex items-center justify-between text-xs font-medium text-[#292B27]">
                <span>Read article</span>
                <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </div>
            </div>
          </Link>
        ))}
      </div>

    </div>
  );
}
