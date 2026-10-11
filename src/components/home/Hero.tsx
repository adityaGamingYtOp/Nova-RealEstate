"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Search, MapPin, Building, ArrowRight, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/Button";

interface HeroProps {
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  selectedType: string;
  setSelectedType: (type: string) => void;
  onSearchSubmit: () => void;
}

export function Hero({
  searchQuery,
  setSearchQuery,
  selectedType,
  setSelectedType,
  onSearchSubmit,
}: HeroProps) {
  const propertyTypes = ["All", "Villa", "Penthouse", "Pavilion"];

  return (
    <section className="relative pt-28 pb-16 md:pt-36 md:pb-24 bg-gradient-to-b from-white via-[#fbfbf9] to-white border-b border-[#eeece6] overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Column: Heading with Homyz Orange Circle, Subhead, Search Box, Statistics */}
          <div className="lg:col-span-7 space-y-8">
            
            {/* Top Pill Accent (Illustrative Portfolio Concept) */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#f7f3ec] border border-[#ded9cf] text-[#7a5f3d] text-xs font-medium tracking-wide">
              <Sparkles className="w-3.5 h-3.5 text-[#ff6200]" />
              <span>Bespoke Residential Residences • Surat, Gujarat (Portfolio Demo)</span>
            </div>

            {/* Expressive Editorial Headline with the authentic Homyz circular accent backdrop */}
            <div className="relative">
              {/* Circular accent backdrop positioned relative to title, adapted from Homyz .orange-circle */}
              <div className="orange-circle hidden sm:block animate-pulse duration-1000" />
              
              <h1 className="hero-anim-title font-serif text-4xl sm:text-5xl md:text-6xl lg:text-[62px] text-[#121316] leading-[1.12] tracking-tight font-medium relative z-10">
                Discover <br />
                <span className="text-[#ff6200] font-normal">Most Suitable</span> <br />
                Property.
              </h1>
              <div className="hero-anim-title mt-4 text-base sm:text-lg text-[#64676f] font-sans max-w-xl leading-relaxed space-y-1">
                <p>Find a variety of properties that suit you very easily.</p>
                <p className="text-sm sm:text-base text-[#9497a0]">Forget all difficulties in finding a residence for you.</p>
              </div>
            </div>

            {/* Interactive Search Bar (Directly adapted from Ananya01Agrawal SearchBar pattern) */}
            <div className="hero-anim-search bg-white p-2.5 sm:p-3 rounded-2xl border border-[#ded9cf] shadow-[0_8px_30px_rgb(0,0,0,0.06)] max-w-xl transition-all focus-within:border-[#ff6200] focus-within:ring-2 focus-within:ring-[#ff6200]/20">
              {/* Type Switcher Pills */}
              <div className="flex items-center gap-1.5 pb-2.5 mb-2.5 border-b border-[#eeece6] overflow-x-auto text-xs">
                <span className="text-[#9497a0] font-mono uppercase tracking-wider text-[11px] mr-2">Type:</span>
                {propertyTypes.map((type) => (
                  <button
                    key={type}
                    type="button"
                    onClick={() => setSelectedType(type)}
                    className={`px-3 py-1 rounded-full font-medium transition-colors cursor-pointer ${
                      selectedType === type
                        ? "bg-[#121316] text-white"
                        : "bg-[#f4f3ef] text-[#64676f] hover:bg-[#eeece6]"
                    }`}
                  >
                    {type}
                  </button>
                ))}
              </div>

              {/* Input & Search Action */}
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2">
                <div className="flex items-center gap-3 px-3 flex-1">
                  <MapPin className="w-5 h-5 text-[#ff6200] shrink-0" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search location (e.g. Dumas, Vesu, Adajan, City Light)..."
                    className="w-full text-sm text-[#121316] placeholder-[#9497a0] bg-transparent focus:outline-none"
                    aria-label="Search properties by title or location"
                  />
                </div>
                <Button
                  variant="primary"
                  size="md"
                  onClick={onSearchSubmit}
                  className="bg-[#121316] hover:bg-[#ff6200] text-white rounded-xl text-xs py-3 sm:py-2.5 font-medium shrink-0"
                >
                  <Search className="w-4 h-4 mr-1.5" />
                  <span>Search</span>
                </Button>
              </div>
            </div>

            {/* Credibility & Scale Metric Numbers (Directly adapted from Homyz stats counter) */}
            <div className="grid grid-cols-3 gap-6 pt-4 border-t border-[#eeece6] max-w-lg">
              <div className="hero-anim-stat">
                <span className="block font-serif text-2xl sm:text-3xl text-[#121316] font-semibold">
                  9,000 <span className="text-[#ff6200]">+</span>
                </span>
                <span className="block text-xs text-[#64676f] uppercase font-mono tracking-wider mt-0.5">
                  Premium Product
                </span>
              </div>
              <div className="hero-anim-stat">
                <span className="block font-serif text-2xl sm:text-3xl text-[#121316] font-semibold">
                  2,000 <span className="text-[#ff6200]">+</span>
                </span>
                <span className="block text-xs text-[#64676f] uppercase font-mono tracking-wider mt-0.5">
                  Happy Customer
                </span>
              </div>
              <div className="hero-anim-stat">
                <span className="block font-serif text-2xl sm:text-3xl text-[#121316] font-semibold">
                  28 <span className="text-[#ff6200]">+</span>
                </span>
                <span className="block text-xs text-[#64676f] uppercase font-mono tracking-wider mt-0.5">
                  Awards Winning
                </span>
              </div>
            </div>

          </div>

          {/* Right Column: High-Impact Framed Residential Photography matching Homyz arched frame */}
          <div className="lg:col-span-5 flex justify-center">
            <div className="hero-anim-image relative w-full max-w-[420px]">
              
              {/* Outer Decorative Architectural Arch Frame from Homyz .image-container */}
              <div className="relative w-full aspect-[4/5] rounded-t-[140px] rounded-b-3xl overflow-hidden border-8 border-white shadow-[0_20px_50px_rgba(0,0,0,0.12)] bg-[#eeece6] group">
                <Image
                  src="https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?q=80&w=1600&auto=format&fit=crop"
                  alt="Modern light-filled luxury villa with reflecting pool in Surat"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 420px"
                  className="object-cover object-center group-hover:scale-105 transition-transform duration-700 ease-out"
                />
                
                {/* Subtle soft gradient overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
                
                {/* Bottom Property Tag Card */}
                <div className="absolute bottom-5 left-5 right-5 p-4 rounded-xl bg-white/95 backdrop-blur-md border border-white/40 shadow-lg flex items-center justify-between">
                  <div>
                    <span className="text-[10px] uppercase font-mono tracking-widest text-[#ff6200] block">
                      Featured Sanctuary
                    </span>
                    <h3 className="font-serif text-base text-[#121316] font-medium">
                      The Veridian Pavilions
                    </h3>
                    <p className="text-xs text-[#64676f]">Vesu Canal Road • From ₹ 6.2 Cr</p>
                  </div>
                  <Link
                    href="/projects/the-veridian-villas"
                    className="w-8 h-8 rounded-full bg-[#121316] text-white flex items-center justify-center hover:bg-[#ff6200] transition-colors"
                    aria-label="View Veridian Pavilion"
                  >
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>

              {/* Floating Architectural Badge (Demonstration study) */}
              <div className="hidden sm:flex absolute -top-4 -left-4 bg-white py-3 px-4 rounded-xl border border-[#eeece6] shadow-md items-center gap-3">
                <div className="w-9 h-9 rounded-full bg-[#f7f3ec] flex items-center justify-center text-[#ff6200]">
                  <Sparkles className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-xs font-semibold text-[#121316]">Concept Master Plan</div>
                  <div className="text-[11px] text-[#64676f]">NovaCreatives Portfolio</div>
                </div>
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
