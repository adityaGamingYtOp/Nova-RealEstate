"use client";

import React, { useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowDown, Compass, MapPin } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { useGSAP } from "@gsap/react";
import gsap from "@/lib/gsap";

export function HeroCinematic() {
  const containerRef = useRef<HTMLDivElement>(null);
  const mediaRef = useRef<HTMLDivElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const telemetryRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      // Check for user reduced motion preference
      const prefersReducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;

      if (prefersReducedMotion) {
        // Simple instant reveal
        gsap.set([headlineRef.current, telemetryRef.current], {
          opacity: 1,
          y: 0,
        });
        return;
      }

      // Initial Entrance Timeline
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

      tl.fromTo(
        mediaRef.current,
        { scale: 1.08, opacity: 0.8 },
        { scale: 1, opacity: 1, duration: 1.8, ease: "power2.out" }
      )
        .fromTo(
          headlineRef.current,
          { y: 40, opacity: 0 },
          { y: 0, opacity: 1, duration: 1.4 },
          "-=1.2"
        )
        .fromTo(
          telemetryRef.current,
          { opacity: 0, y: 20 },
          { opacity: 1, y: 0, duration: 1 },
          "-=0.8"
        );

      // Scroll-driven Parallax effect on the architectural image
      if (containerRef.current && mediaRef.current) {
        gsap.to(mediaRef.current, {
          yPercent: 18,
          scale: 1.05,
          ease: "none",
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top top",
            end: "bottom top",
            scrub: 1.2,
          },
        });
      }
    },
    { scope: containerRef }
  );

  return (
    <section
      ref={containerRef}
      className="relative min-h-[95vh] lg:min-h-screen flex items-end justify-between overflow-hidden bg-[#121314] text-[#f9f8f5] pt-36 md:pt-40 pb-16 px-6 md:px-12"
      aria-label="Serein Residences Introduction"
    >
      {/* Background Architectural Canvas (High-res warm tone luxury architecture) */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
        <div ref={mediaRef} className="relative w-full h-full will-change-transform">
          <Image
            src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=2400&auto=format&fit=crop"
            alt="Sculptural travertine and limestone architectural facade of Serein Residences at dusk"
            fill
            priority
            sizes="100vw"
            className="object-cover object-center filter brightness-[0.72] contrast-[1.08]"
          />
          {/* Subtle gradient scrim for supreme legibility */}
          <div className="absolute inset-0 bg-gradient-to-t from-[#121314] via-[#121314]/50 to-black/40" />
        </div>
      </div>

      {/* Hero Content Grid */}
      <div className="relative z-10 w-full max-w-7xl mx-auto flex flex-col justify-between h-full space-y-12 md:space-y-16">
        {/* Top Architectural Telemetry & Monogram Bar with adequate top clearance */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-white/20 pb-5 text-[11px] sm:text-xs uppercase tracking-[0.22em] sm:tracking-[0.25em] font-mono text-[#d0ccc2]">
          <div className="flex items-center gap-2">
            <MapPin className="w-3.5 h-3.5 text-[#b0936e] shrink-0" />
            <span>Surat, Gujarat • 21.1702° N, 72.8311° E</span>
          </div>
          <div className="flex items-center gap-2">
            <Compass className="w-3.5 h-3.5 text-[#b0936e] shrink-0" />
            <span>Flagship Collection • Edition of 14</span>
          </div>
        </div>

        {/* Hero Title & Primary Stance */}
        <div className="max-w-4xl pt-4 md:pt-12">
          <p className="font-mono text-xs uppercase tracking-[0.3em] text-[#b0936e] mb-4">
            Aurelis Signature Sanctuary
          </p>
          <h1
            ref={headlineRef}
            className="font-serif text-4xl sm:text-6xl md:text-7xl lg:text-8xl leading-[1.08] tracking-tight font-normal text-white mb-6 md:mb-8"
          >
            Serein Residences.
            <br />
            <span className="text-[#d0ccc2]/95 font-light">
              Architecture in Quietude.
            </span>
          </h1>

          <p className="text-base sm:text-lg md:text-xl text-[#d0ccc2] max-w-2xl font-sans font-light leading-relaxed mb-8 md:mb-10">
            Fourteen bespoke multi-level pavilions sculpted from Dhrangadhra
            sandstone and fluted glass. Thoughtfully engineered for Surat’s
            coastal microclimate with deep private verandas and internal courtyards.
          </p>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
            <Link href="/projects/serein-residences">
              <Button
                variant="primary"
                size="lg"
                className="w-full sm:w-auto bg-[#f9f8f5] text-[#121314] hover:bg-white border-white"
              >
                Explore Serein Residence
              </Button>
            </Link>
            <Link href="/contact">
              <Button
                variant="outline"
                size="lg"
                className="w-full sm:w-auto text-white border-white/40 hover:border-white hover:bg-white/10"
              >
                Inquire For Private Preview
              </Button>
            </Link>
          </div>
        </div>

        {/* Bottom Specs & Scroll Cue Bar */}
        <div
          ref={telemetryRef}
          className="grid grid-cols-2 md:grid-cols-4 gap-6 pt-8 border-t border-white/20 text-white/95"
        >
          <div>
            <span className="block font-mono text-[10px] uppercase tracking-widest text-[#8e8d88]">
              Private Residences
            </span>
            <span className="font-serif text-2xl md:text-3xl text-white">
              14 Suites
            </span>
          </div>
          <div>
            <span className="block font-mono text-[10px] uppercase tracking-widest text-[#8e8d88]">
              Living Area
            </span>
            <span className="font-serif text-2xl md:text-3xl text-white">
              6,800 – 11,200 <span className="text-xs font-mono">SQ.FT</span>
            </span>
          </div>
          <div>
            <span className="block font-mono text-[10px] uppercase tracking-widest text-[#8e8d88]">
              Primary Materiality
            </span>
            <span className="font-serif text-2xl md:text-3xl text-white">
              Limestone & Teak
            </span>
          </div>
          <div className="flex items-end justify-start md:justify-end">
            <a
              href="#concept"
              className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] font-mono text-[#d0ccc2] hover:text-white transition-colors"
            >
              <span>Scroll to Discover</span>
              <ArrowDown className="w-3.5 h-3.5 animate-bounce" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
