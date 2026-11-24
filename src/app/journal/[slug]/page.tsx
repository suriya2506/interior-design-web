import { notFound } from "next/navigation";
import Link from "next/link";
import { articlesData } from "@/data/articles";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import type { Metadata } from "next";

interface ArticlePageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return articlesData.map((article) => ({
    slug: article.slug,
  }));
}

export async function generateMetadata({ params }: ArticlePageProps): Promise<Metadata> {
  const { slug } = await params;
  const article = articlesData.find((a) => a.slug === slug);
  if (!article) return { title: "Article Not Found" };

  return {
    title: `${article.title} — The Notebook`,
    description: article.excerpt,
  };
}

export default async function ArticleDetailPage({ params }: ArticlePageProps) {
  const { slug } = await params;
  const article = articlesData.find((a) => a.slug === slug);

  if (!article) {
    notFound();
  }

  const relatedArticles = articlesData.filter((a) => a.slug !== article.slug).slice(0, 2);

  return (
    <div className="py-12 sm:py-20 max-w-4xl mx-auto px-5 sm:px-8 space-y-12">
      
      {/* Back Link */}
      <div>
        <Link
          href="/journal"
          className="inline-flex items-center gap-2 text-xs font-mono-tech text-[#74756E] hover:text-[#292B27] transition-colors"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Back to The Notebook</span>
        </Link>
      </div>

      {/* Header */}
      <div className="space-y-4 border-b border-[#D9D5CB] pb-8">
        <div className="flex items-center justify-between text-xs font-mono-tech text-[#80674F]">
          <span>{article.category}</span>
          <span>{article.publishedAt} &bull; {article.readingTime}</span>
        </div>
        <h1 className="font-serif-editorial text-3xl sm:text-5xl text-[#292B27] font-medium leading-tight">
          {article.title}
        </h1>
        <p className="text-base sm:text-lg text-[#52544F] leading-relaxed italic">
          {article.excerpt}
        </p>
      </div>

      {/* Primary Image Frame */}
      <div className="relative w-full h-64 sm:h-80 bg-[#EAE6DE] border border-[#D9D5CB] rounded-xs flex items-center justify-center">
        <span className="font-mono-tech text-xs text-[#74756E]">
          [{article.title} &bull; Editorial Photography Frame]
        </span>
      </div>

      {/* Article Body */}
      <article className="space-y-6 text-[#292B27] text-base leading-relaxed font-sans max-w-prose">
        {article.body.map((paragraph, idx) => (
          <p key={idx} className="leading-relaxed">
            {paragraph}
          </p>
        ))}
      </article>

      {/* Related Articles */}
      <div className="pt-12 border-t border-[#D9D5CB] space-y-6">
        <h2 className="font-serif-editorial text-2xl text-[#292B27] font-medium">
          More from The Notebook
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {relatedArticles.map((rel) => (
            <Link
              key={rel.slug}
              href={`/journal/${rel.slug}`}
              className="p-5 bg-[#FBFAF7] border border-[#D9D5CB] hover:border-[#292B27] rounded-xs flex items-center justify-between transition-colors"
            >
              <div>
                <span className="font-mono-tech text-xs text-[#80674F]">{rel.category}</span>
                <h3 className="font-serif-editorial text-lg text-[#292B27]">{rel.title}</h3>
              </div>
              <ArrowUpRight className="w-4 h-4 text-[#74756E]" />
            </Link>
          ))}
        </div>
      </div>

    </div>
  );
}
