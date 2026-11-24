import { notFound } from "next/navigation";
import Link from "next/link";
import { servicesData } from "@/data/services";
import { ArrowLeft, ArrowUpRight, CheckCircle2 } from "lucide-react";
import type { Metadata } from "next";

interface ServicePageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return servicesData.map((service) => ({
    slug: service.slug,
  }));
}

export async function generateMetadata({ params }: ServicePageProps): Promise<Metadata> {
  const { slug } = await params;
  const service = servicesData.find((s) => s.slug === slug);
  if (!service) return { title: "Service Not Found" };

  return {
    title: `${service.title} — Disciplines`,
    description: service.shortDescription,
  };
}

export default async function ServiceDetailPage({ params }: ServicePageProps) {
  const { slug } = await params;
  const service = servicesData.find((s) => s.slug === slug);

  if (!service) {
    notFound();
  }

  const relatedServices = servicesData.filter((s) =>
    service.relatedServiceSlugs.includes(s.slug)
  );

  return (
    <div className="py-12 sm:py-20 max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 space-y-16">
      
      {/* Back Link */}
      <div>
        <Link
          href="/services"
          className="inline-flex items-center gap-2 text-xs font-mono-tech text-[#74756E] hover:text-[#292B27] transition-colors"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>All Disciplines & Services</span>
        </Link>
      </div>

      {/* Hero Header */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 items-start border-b border-[#D9D5CB] pb-12">
        <div className="lg:col-span-2 space-y-4">
          <span className="font-mono-tech text-xs tracking-widest text-[#80674F] uppercase font-semibold">
            {service.category}
          </span>
          <h1 className="font-serif-editorial text-4xl sm:text-6xl text-[#292B27] font-medium leading-tight">
            {service.title}
          </h1>
          <p className="text-lg sm:text-xl text-[#52544F] leading-relaxed">
            {service.description}
          </p>
        </div>

        {/* Quick CTA Box */}
        <div className="bg-[#FBFAF7] border border-[#D9D5CB] p-6 rounded-xs space-y-4 shadow-subtle">
          <span className="font-mono-tech text-xs text-[#80674F] uppercase tracking-wider font-semibold">
            Studio Consultation
          </span>
          <p className="text-xs text-[#74756E] leading-relaxed">
            Discuss your requirements for {service.title.toLowerCase()} with an interior architect.
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center justify-center gap-2 w-full px-5 py-3 bg-[#242722] text-[#F4F1EA] text-xs font-medium rounded-xs hover:bg-[#191B17] transition-colors"
          >
            <span>Configure Project Brief</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>

      {/* Scope Details */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
        <div className="space-y-6">
          <h2 className="font-serif-editorial text-2xl text-[#292B27] font-medium">
            What is Included in Scope
          </h2>
          <ul className="space-y-3">
            {service.whatIsIncluded.map((item, idx) => (
              <li key={idx} className="flex items-start gap-3 text-sm text-[#52544F]">
                <CheckCircle2 className="w-4 h-4 text-[#80674F] shrink-0 mt-0.5" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Related Services */}
        <div className="space-y-6">
          <h2 className="font-serif-editorial text-2xl text-[#292B27] font-medium">
            Complementary Disciplines
          </h2>
          <div className="space-y-3">
            {relatedServices.map((rel) => (
              <Link
                key={rel.slug}
                href={`/services/${rel.slug}`}
                className="group p-4 bg-[#FBFAF7] border border-[#D9D5CB] hover:border-[#292B27] rounded-xs flex items-center justify-between transition-colors"
              >
                <div>
                  <div className="text-sm font-medium text-[#292B27] group-hover:text-[#80674F]">
                    {rel.title}
                  </div>
                  <div className="font-mono-tech text-xs text-[#74756E]">
                    {rel.category}
                  </div>
                </div>
                <ArrowUpRight className="w-4 h-4 text-[#74756E] group-hover:text-[#292B27]" />
              </Link>
            ))}
          </div>
        </div>
      </div>

    </div>
  );
}
