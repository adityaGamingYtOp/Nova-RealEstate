"use client";

import React, { useState } from "react";
import Image from "next/image";
import { ChevronDown, ShieldCheck, TrendingDown, Award } from "lucide-react";

export function ValueSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const values = [
    {
      icon: ShieldCheck,
      title: "Best Interest Rates & Escrow Protection",
      subtitle: "Illustrative Concept Value",
      content:
        "Transparent banking partnerships with competitive property financing terms and milestone-linked escrow payment schedules for all residential releases.",
    },
    {
      icon: TrendingDown,
      title: "Price Stability & Fixed Handover Terms",
      subtitle: "Illustrative Architectural Commitment",
      content:
        "Protection against speculative market spikes through firm lock-in construction pricing and clear handover timelines across all enclaves.",
    },
    {
      icon: Award,
      title: "Fair Market Valuation & Resale Merit",
      subtitle: "Concept Value Discipline",
      content:
        "Every residence is architecturally valued on stone durability, climate orientation, and acoustic isolation to preserve enduring generational capital value.",
    },
  ];

  return (
    <section id="value" className="py-20 md:py-28 bg-[#fbfbf9] border-b border-[#eeece6]">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Column: Arched Image Frame matching Homyz Value.jsx .image-container */}
          <div className="scroll-reveal-value-img lg:col-span-5 flex justify-center">
            <div className="relative w-full max-w-[420px] aspect-[4/5] rounded-t-[140px] rounded-b-3xl overflow-hidden border-8 border-white shadow-2xl bg-[#eeece6]">
              <Image
                src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=1200&auto=format&fit=crop"
                alt="Aurelis Architectural Value & Craftsmanship"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 420px"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
              <div className="absolute bottom-6 left-6 right-6 text-white space-y-1">
                <span className="text-[10px] font-mono uppercase tracking-widest text-[#ded9cf]">
                  Architectural Provenance
                </span>
                <h4 className="font-serif text-lg font-medium">
                  Light, Stone & Proportion
                </h4>
                <p className="text-xs text-white/80">
                  Concept portfolio study by NovaCreatives.
                </p>
              </div>
            </div>
          </div>

          {/* Right Column: Title, Subtitle, and Accordion matching Homyz Value.jsx */}
          <div className="scroll-reveal-value-content lg:col-span-7 space-y-6">
            <div>
              <span className="text-xs uppercase font-mono tracking-[0.25em] text-[#ff6200] font-semibold block mb-2">
                Our Value
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl text-[#121316] leading-tight font-medium">
                Value We Bring to You.
              </h2>
              <p className="text-sm sm:text-base text-[#64676f] mt-3 leading-relaxed">
                We are dedicated to helping you discover an enduring residential sanctuary. We believe a thoughtfully crafted home significantly enhances quality of life.
              </p>
            </div>

            {/* Accordion Items */}
            <div className="space-y-3.5 pt-2">
              {values.map((val, idx) => {
                const isOpen = openIndex === idx;
                const Icon = val.icon;

                return (
                  <div
                    key={val.title}
                    className={`bg-white rounded-2xl border transition-all duration-300 overflow-hidden ${
                      isOpen
                        ? "border-[#ded9cf] shadow-[0_8px_24px_rgba(0,0,0,0.04)]"
                        : "border-[#eeece6] hover:border-[#ded9cf]"
                    }`}
                  >
                    <button
                      onClick={() => setOpenIndex(isOpen ? null : idx)}
                      className="w-full p-5 sm:p-6 text-left flex items-center justify-between gap-4 cursor-pointer focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#9a7b56]"
                      aria-expanded={isOpen}
                    >
                      <div className="flex items-center gap-4">
                        <div
                          className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 transition-colors ${
                            isOpen
                              ? "bg-[#1f3e72] text-white"
                              : "bg-[#eeeeff] text-[#1f3e72]"
                          }`}
                        >
                          <Icon className="w-5 h-5" />
                        </div>
                        <div>
                          <span className="text-[10px] font-mono uppercase tracking-wider text-[#9497a0] block">
                            {val.subtitle}
                          </span>
                          <h3 className="font-serif text-base sm:text-lg text-[#121316] font-medium">
                            {val.title}
                          </h3>
                        </div>
                      </div>
                      <div
                        className={`w-7 h-7 rounded-full border border-[#ded9cf] flex items-center justify-center text-[#64676f] shrink-0 transition-transform duration-300 ${
                          isOpen ? "rotate-180 bg-black/5" : ""
                        }`}
                      >
                        <ChevronDown className="w-4 h-4" />
                      </div>
                    </button>

                    {isOpen && (
                      <div className="px-5 sm:px-6 pb-6 pt-1 text-sm text-[#64676f] leading-relaxed border-t border-[#f4f3ef] animate-in fade-in duration-200">
                        <p>{val.content}</p>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            <div className="pt-2 text-[11px] font-mono text-[#9497a0]">
              * Illustrative real-estate portfolio demonstration prepared for NovaCreatives.
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
