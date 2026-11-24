import Link from "next/link";
import { servicesData } from "@/data/services";
import { ArrowUpRight } from "lucide-react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Disciplines & Services",
  description: "Twelve specialized interior and architectural disciplines across residential living, commercial workspaces, and acoustic finishes.",
};

export default function ServicesPage() {
  const categories = ["Spaces for living", "Spaces for working", "Details that finish it"] as const;

  return (
    <div className="py-12 sm:py-20 max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 space-y-16">
      
      {/* Page Header */}
      <div className="max-w-3xl space-y-4">
        <span className="font-mono-tech text-xs tracking-widest text-[#80674F] uppercase font-semibold">
          02 / OUR PRACTICE
        </span>
        <h1 className="font-serif-editorial text-4xl sm:text-6xl text-[#292B27] font-medium leading-tight">
          One space, many possibilities.
        </h1>
        <p className="text-base sm:text-lg text-[#52544F] leading-relaxed">
          Our practice organizes services across three dedicated pillars: residential sanctuary, commercial efficiency, and refined finishing details.
        </p>
      </div>

      {/* Services Categories */}
      <div className="space-y-16">
        {categories.map((category, catIndex) => {
          const categoryServices = servicesData.filter((s) => s.category === category);

          return (
            <div key={category} className="space-y-6">
              <div className="flex items-center gap-4 border-b border-[#D9D5CB] pb-4">
                <span className="font-mono-tech text-xs font-bold text-[#80674F]">
                  0{catIndex + 1} /
                </span>
                <h2 className="font-serif-editorial text-2xl sm:text-3xl text-[#292B27] font-medium">
                  {category}
                </h2>
                <span className="ml-auto font-mono-tech text-xs text-[#74756E]">
                  {categoryServices.length} Disciplines
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {categoryServices.map((service) => (
                  <Link
                    key={service.slug}
                    href={`/services/${service.slug}`}
                    className="group bg-[#FBFAF7] border border-[#D9D5CB] hover:border-[#292B27] p-6 rounded-xs transition-all flex flex-col justify-between space-y-4 shadow-subtle hover:shadow-card"
                  >
                    <div className="space-y-2">
                      <h3 className="font-serif-editorial text-xl text-[#292B27] group-hover:text-[#80674F] transition-colors">
                        {service.title}
                      </h3>
                      <p className="text-xs text-[#74756E] leading-relaxed line-clamp-3">
                        {service.shortDescription}
                      </p>
                    </div>

                    <div className="pt-2 flex items-center justify-between text-xs font-medium text-[#292B27]">
                      <span>Explore scope</span>
                      <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          );
        })}
      </div>

    </div>
  );
}
