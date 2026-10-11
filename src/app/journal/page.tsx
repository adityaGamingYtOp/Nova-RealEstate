import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Navigation } from "@/components/layout/Navigation";
import { Footer } from "@/components/layout/Footer";
import { ArrowLeft, Clock, BookOpen } from "lucide-react";

export const ARTICLES = [
  {
    slug: "biophilic-architecture-coastal-gujarat",
    title: "Biophilic Architecture & Passive Ventilation in Coastal Gujarat",
    date: "March 2026",
    readTime: "6 min read",
    category: "Architecture & Engineering",
    excerpt: "How traditional stepwell air columns and deep shaded loggias reduce internal temperatures by 5°C along Surat's Dumas coastline without active chilling.",
    image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=1200&auto=format&fit=crop",
    content: `
      Designing high-end residences in coastal Gujarat requires reconciling intense summer heat with humid Arabian Sea breezes. 
      Rather than relying strictly on heavy mechanical HVAC loads, Aurelis Developments investigates the intersection of traditional Gujarati stepwell geometry and modern aerodynamics.
      
      By orienting living volumes with high-level clerestory louvers and subterranean water courtyards, air is naturally drafted through living rooms and shaded verandas. The result is an enduring sanctuary that feels naturally grounded and acoustic quiet.
    `
  },
  {
    slug: "stone-provenance-dhrangadhra-sandstone",
    title: "Material Provenance: The Enduring Life of Dhrangadhra Sandstone",
    date: "February 2026",
    readTime: "4 min read",
    category: "Materiality & Craft",
    excerpt: "Why natural yellow limestone quarried in Surendranagar outlasts synthetic composite panels against marine salt crystallization.",
    image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?q=80&w=1200&auto=format&fit=crop",
    content: `
      Synthetic cladding systems frequently degrade under marine sun and salt spray within seven years. Dhrangadhra sandstone, formed over millions of years, possesses natural mineral resilience that hardens upon atmospheric exposure.
      
      In every Aurelis project, sandstone blocks are hand-dressed by master stone masons, ensuring that facades age with a warm golden patina rather than deteriorating surfaces.
    `
  },
  {
    slug: "the-psychology-of-acoustic-sanctuary",
    title: "The Architecture of Silence: Acoustic Sanctuary in Growing Metropolises",
    date: "January 2026",
    readTime: "5 min read",
    category: "Spatial Philosophy",
    excerpt: "Engineering multi-layered buffer courtyards and heavy masonry mass to eliminate urban noise from luxury home interiors.",
    image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?q=80&w=1200&auto=format&fit=crop",
    content: `
      In rapidly expanding cities like Surat, the greatest luxury is acoustic silence. Modern residential design often prioritizes thin floor-to-ceiling glass at the expense of sound isolation.
      
      We counter this by introducing staggered perimeter masonry walls, dense tropical foliage screens, and dual-layer laminated acoustic glass that dampens urban decibel levels to museum-quiet standards.
    `
  }
];

export default function JournalPage() {
  return (
    <div className="flex flex-col min-h-screen bg-white text-[#121316]">
      <Navigation />

      <main className="flex-1 pt-28 pb-24 px-6 md:px-12 max-w-7xl mx-auto w-full">
        {/* Header */}
        <div className="max-w-3xl space-y-4 mb-16">
          <span className="text-xs uppercase font-mono tracking-[0.25em] text-[#ff6200] font-semibold block">
            Journal & Architectural Essays
          </span>
          <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl text-[#121316] font-medium leading-tight">
            Perspectives on Materiality, Climate & Enduring Design.
          </h1>
          <p className="text-sm sm:text-base text-[#64676f] leading-relaxed">
            Thought leadership, design research, and architectural observations from the Aurelis studio and NovaCreatives portfolio laboratory.
          </p>
        </div>

        {/* Articles Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {ARTICLES.map((article) => (
            <article
              key={article.slug}
              className="bg-white rounded-2xl border border-[#eeece6] overflow-hidden flex flex-col justify-between hover:shadow-lg transition-all duration-300 group"
            >
              <div>
                <div className="relative aspect-[16/10] overflow-hidden bg-[#f4f3ef]">
                  <Image
                    src={article.image}
                    alt={article.title}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-700"
                    sizes="(max-width: 768px) 100vw, 33vw"
                  />
                  <div className="absolute top-3.5 left-3.5 px-2.5 py-1 rounded-md text-[10px] font-mono uppercase tracking-wider bg-white/95 text-[#121316] font-medium shadow-sm">
                    {article.category}
                  </div>
                </div>

                <div className="p-6 space-y-3">
                  <div className="flex items-center gap-3 text-xs font-mono text-[#9497a0]">
                    <span>{article.date}</span>
                    <span>•</span>
                    <span className="flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5" />
                      {article.readTime}
                    </span>
                  </div>

                  <h2 className="font-serif text-xl text-[#121316] group-hover:text-[#ff6200] transition-colors font-medium">
                    {article.title}
                  </h2>

                  <p className="text-xs text-[#64676f] leading-relaxed line-clamp-3">
                    {article.excerpt}
                  </p>
                </div>
              </div>

              <div className="p-6 pt-0">
                <Link
                  href={`/journal/${article.slug}`}
                  className="inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-wider text-[#121316] group-hover:text-[#ff6200] font-semibold"
                >
                  <span>Read Article</span>
                  <span className="transition-transform group-hover:translate-x-1">→</span>
                </Link>
              </div>
            </article>
          ))}
        </div>
      </main>

      <Footer />
    </div>
  );
}
