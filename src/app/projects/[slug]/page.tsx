import { notFound } from "next/navigation";
import Link from "next/link";
import { projectsData } from "@/data/projects";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import type { Metadata } from "next";

interface ProjectPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return projectsData.map((project) => ({
    slug: project.slug,
  }));
}

export async function generateMetadata({ params }: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = projectsData.find((p) => p.slug === slug);
  if (!project) return { title: "Project Not Found" };

  return {
    title: `${project.title} — Case Study`,
    description: project.summary,
  };
}

export default async function ProjectDetailPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = projectsData.find((p) => p.slug === slug);

  if (!project) {
    notFound();
  }

  const relatedProjects = projectsData.filter((p) => p.slug !== project.slug).slice(0, 2);

  return (
    <div className="py-12 sm:py-20 max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 space-y-16">
      
      {/* Back Link */}
      <div>
        <Link
          href="/gallery"
          className="inline-flex items-center gap-2 text-xs font-mono-tech text-[#74756E] hover:text-[#292B27] transition-colors"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Back to Portfolio Gallery</span>
        </Link>
      </div>

      {/* Project Header */}
      <div className="space-y-4 max-w-4xl border-b border-[#D9D5CB] pb-10">
        <div className="flex flex-wrap items-center gap-3">
          <span className="font-mono-tech text-xs tracking-widest text-[#80674F] uppercase font-semibold">
            {project.type} &bull; {project.style}
          </span>
          {project.isIllustrative && (
            <span className="bg-[#242722] text-[#F4F1EA] font-mono-tech text-[10px] uppercase tracking-wider px-2 py-0.5 rounded-xs">
              Demo Project &bull; Illustrative Concept
            </span>
          )}
        </div>
        <h1 className="font-serif-editorial text-4xl sm:text-6xl text-[#292B27] font-medium leading-tight">
          {project.title}
        </h1>
        <p className="text-lg sm:text-xl text-[#52544F] leading-relaxed">
          {project.summary}
        </p>
      </div>

      {/* Main Image Banner Frame */}
      <div className="relative w-full h-80 sm:h-96 lg:h-[480px] bg-[#EAE6DE] border border-[#D9D5CB] rounded-xs flex items-center justify-center">
        <span className="font-mono-tech text-xs text-[#74756E]">
          [{project.title} &bull; Primary Architectural Photography Frame]
        </span>
      </div>

      {/* 3-Column Narrative: The Brief, The Approach, The Details */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-6 border-t border-[#D9D5CB]">
        <div className="space-y-3 bg-[#FBFAF7] border border-[#D9D5CB] p-6 rounded-xs">
          <span className="font-mono-tech text-xs uppercase tracking-wider text-[#80674F] font-semibold">
            01 / The Brief
          </span>
          <p className="text-sm text-[#52544F] leading-relaxed">
            {project.brief}
          </p>
        </div>

        <div className="space-y-3 bg-[#FBFAF7] border border-[#D9D5CB] p-6 rounded-xs">
          <span className="font-mono-tech text-xs uppercase tracking-wider text-[#80674F] font-semibold">
            02 / The Approach
          </span>
          <p className="text-sm text-[#52544F] leading-relaxed">
            {project.approach}
          </p>
        </div>

        <div className="space-y-3 bg-[#FBFAF7] border border-[#D9D5CB] p-6 rounded-xs">
          <span className="font-mono-tech text-xs uppercase tracking-wider text-[#80674F] font-semibold">
            03 / The Details
          </span>
          <p className="text-sm text-[#52544F] leading-relaxed">
            {project.details}
          </p>
        </div>
      </div>

      {/* Related Projects */}
      <div className="pt-12 border-t border-[#D9D5CB] space-y-6">
        <h2 className="font-serif-editorial text-2xl text-[#292B27] font-medium">
          Related Case Studies
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {relatedProjects.map((rel) => (
            <Link
              key={rel.slug}
              href={`/projects/${rel.slug}`}
              className="p-6 bg-[#FBFAF7] border border-[#D9D5CB] hover:border-[#292B27] rounded-xs flex items-center justify-between transition-colors"
            >
              <div>
                <span className="font-mono-tech text-xs text-[#80674F]">{rel.type}</span>
                <h3 className="font-serif-editorial text-xl text-[#292B27]">{rel.title}</h3>
              </div>
              <ArrowUpRight className="w-4 h-4 text-[#74756E]" />
            </Link>
          ))}
        </div>
      </div>

    </div>
  );
}
