import Link from "next/link";
import { articlesData } from "@/data/articles";
import { ArrowUpRight } from "lucide-react";

export function JournalPreview() {
  return (
    <section className="py-16 sm:py-24 border-b border-[#D9D5CB]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 space-y-12">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-[#D9D5CB] pb-8">
          <div className="max-w-3xl space-y-3">
            <span className="font-mono-tech text-xs tracking-widest text-[#80674F] uppercase font-semibold">
              04 / THE NOTEBOOK
            </span>
            <h2 className="font-serif-editorial text-3xl sm:text-5xl lg:text-6xl font-medium text-[#292B27] leading-tight">
              Observations on Space & Materiality
            </h2>
            <p className="text-base sm:text-lg text-[#52544F] leading-relaxed">
              Architectural essays, lighting guides, and joinery lessons from our active projects.
            </p>
          </div>

          <Link
            href="/journal"
            className="inline-flex items-center gap-2 text-xs font-mono-tech uppercase tracking-wider text-[#292B27] hover:text-[#80674F] underline underline-offset-8 transition-colors shrink-0"
          >
            <span>Open the journal</span>
            <ArrowUpRight className="w-4 h-4" />
          </Link>
        </div>

        {/* 3 Articles Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {articlesData.map((article, idx) => (
            <Link
              key={article.slug}
              href={`/journal/${article.slug}`}
              className="group bg-[#FBFAF7] border border-[#D9D5CB] hover:border-[#292B27] rounded-xs p-6 sm:p-8 flex flex-col justify-between space-y-6 shadow-subtle hover:shadow-card transition-all"
            >
              {/* Image Frame */}
              <div className="relative h-48 bg-[#EAE6DE] rounded-xs flex items-center justify-center border border-[#D9D5CB] overflow-hidden">
                <img
                  src={article.coverImage}
                  alt={article.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>

              <div className="space-y-3 flex-1 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between text-xs font-mono-tech text-[#80674F] mb-1">
                    <span>0{idx + 1} / {article.category}</span>
                    <span className="text-[#74756E]">{article.readingTime}</span>
                  </div>
                  <h3 className="font-serif-editorial text-2xl text-[#292B27] group-hover:text-[#80674F] transition-colors leading-snug">
                    {article.title}
                  </h3>
                  <p className="text-xs text-[#74756E] leading-relaxed mt-2 line-clamp-3">
                    {article.excerpt}
                  </p>
                </div>

                <div className="pt-4 border-t border-[#EAE6DE] flex items-center justify-between text-xs font-medium text-[#292B27]">
                  <span>Read article</span>
                  <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 text-[#80674F]" />
                </div>
              </div>
            </Link>
          ))}
        </div>

      </div>
    </section>
  );
}
