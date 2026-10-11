import React from "react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Navigation } from "@/components/layout/Navigation";
import { Footer } from "@/components/layout/Footer";
import { ARTICLES } from "../page";
import { ArrowLeft, Clock, Share2 } from "lucide-react";

export const instant = false;

export function generateStaticParams() {
  return ARTICLES.map((article) => ({
    slug: article.slug,
  }));
}

interface ArticlePageProps {
  params: Promise<{ slug: string }>;
}

export default async function ArticleDetailPage({ params }: ArticlePageProps) {
  const { slug } = await params;
  const article = ARTICLES.find((a) => a.slug === slug);

  if (!article) {
    notFound();
  }

  return (
    <div className="flex flex-col min-h-screen bg-white text-[#121316]">
      <Navigation />

      <main className="flex-1 pt-28 pb-24 px-6 md:px-12 max-w-4xl mx-auto w-full">
        <Link
          href="/journal"
          className="inline-flex items-center gap-1.5 text-xs font-mono text-[#ff6200] hover:underline uppercase tracking-wider mb-8"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Back to Journal</span>
        </Link>

        {/* Article Header */}
        <div className="space-y-4 mb-8">
          <div className="flex items-center gap-3 text-xs font-mono text-[#9497a0]">
            <span className="px-2.5 py-1 rounded bg-[#f4f3ef] text-[#121316] font-medium uppercase">
              {article.category}
            </span>
            <span>{article.date}</span>
            <span>•</span>
            <span className="flex items-center gap-1">
              <Clock className="w-3.5 h-3.5" />
              {article.readTime}
            </span>
          </div>

          <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl text-[#121316] font-medium leading-[1.2]">
            {article.title}
          </h1>

          <p className="text-base text-[#64676f] leading-relaxed italic border-l-2 border-[#ff6200] pl-4">
            {article.excerpt}
          </p>
        </div>

        {/* Hero Image */}
        <div className="relative aspect-[16/9] rounded-3xl overflow-hidden bg-[#f4f3ef] mb-12 shadow-xl border border-[#eeece6]">
          <Image
            src={article.image}
            alt={article.title}
            fill
            priority
            className="object-cover"
            sizes="(max-width: 896px) 100vw, 896px"
          />
        </div>

        {/* Article Body */}
        <div className="prose prose-neutral max-w-none text-sm sm:text-base text-[#64676f] leading-relaxed space-y-6">
          <p>
            Coastal environments demand architectural humility. In tropical and semi-arid coastlines like Gujarat, solar radiation and ambient humidity create challenging microclimates that conventional modern glass boxes exacerbate.
          </p>
          <p>
            Rather than relying solely on brute-force mechanical ventilation, the integration of passive thermodynamic strategies—derived from historic regional architecture—delivers superior acoustic tranquility, thermal comfort, and longevity.
          </p>
          <h2 className="font-serif text-2xl text-[#121316] pt-4">
            The Microclimate Formula: Louvers, Lightwells & Mass
          </h2>
          <p>
            By channeling sea breezes through low-level inlets and expelling hot air through high-level stepwell chimneys, the indoor temperature naturally stabilizes between 24°C and 27°C during peak daytime cycles. This reduces baseline electrical dependency while maintaining total acoustic isolation from surrounding urban activity.
          </p>
        </div>

        {/* Footer attribution */}
        <div className="mt-16 pt-8 border-t border-[#eeece6] flex items-center justify-between text-xs font-mono text-[#9497a0]">
          <span>AUTHOR: NOVACREATIVES ATELIER</span>
          <span>LOCATION: SURAT, GUJARAT</span>
        </div>
      </main>

      <Footer />
    </div>
  );
}
