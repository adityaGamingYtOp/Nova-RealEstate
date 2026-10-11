"use client";

import React from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-[#121314] text-[#f9f8f5] border-t border-white/10 pt-20 pb-12 mt-auto">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 pb-16 border-b border-white/10">
          {/* Brand Manifesto Statement */}
          <div className="md:col-span-5 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-3 mb-6">
                <span className="w-8 h-8 rounded-full border border-white/30 flex items-center justify-center font-serif text-sm tracking-widest text-white">
                  A
                </span>
                <span className="font-serif text-xl tracking-[0.25em] uppercase text-white">
                  Aurelis
                </span>
              </div>
              <p className="text-[#8e8d88] text-sm leading-relaxed max-w-sm mb-6">
                Conceiving sculptural architectural sanctuaries anchored in
                natural stone, filtered light, and climate-responsive
                intelligence. Surat, Gujarat.
              </p>
            </div>
            <div className="font-mono text-xs text-[#8e8d88] tracking-widest">
              PORTFOLIO CONCEPT • NOVACREATIVES DEMO
            </div>
          </div>

          {/* Directory Navigation */}
          <div className="md:col-span-3">
            <h4 className="font-mono text-xs uppercase tracking-[0.25em] text-[#8e8d88] mb-6">
              Residences
            </h4>
            <ul className="space-y-3 text-sm">
              <li>
                <Link
                  href="/projects/serein-residences"
                  className="hover:text-white text-[#d0ccc2] transition-colors flex items-center justify-between group"
                >
                  <span>Serein Residences (Flagship)</span>
                  <ArrowUpRight className="w-3.5 h-3.5 opacity-0 group-hover:opacity-100 transition-opacity" />
                </Link>
              </li>
              <li>
                <Link
                  href="/projects"
                  className="hover:text-white text-[#d0ccc2] transition-colors"
                >
                  The Veridian Pavilions
                </Link>
              </li>
              <li>
                <Link
                  href="/projects"
                  className="hover:text-white text-[#d0ccc2] transition-colors"
                >
                  Tapi Riverfront Villa
                </Link>
              </li>
              <li>
                <Link
                  href="/projects"
                  className="hover:text-white text-[#d0ccc2] transition-colors"
                >
                  Estate Directory
                </Link>
              </li>
            </ul>
          </div>

          {/* Atelier Navigation */}
          <div className="md:col-span-2">
            <h4 className="font-mono text-xs uppercase tracking-[0.25em] text-[#8e8d88] mb-6">
              Atelier
            </h4>
            <ul className="space-y-3 text-sm">
              <li>
                <Link
                  href="/about"
                  className="hover:text-white text-[#d0ccc2] transition-colors"
                >
                  Philosophy
                </Link>
              </li>
              <li>
                <Link
                  href="/journal"
                  className="hover:text-white text-[#d0ccc2] transition-colors"
                >
                  Journal & Essays
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="hover:text-white text-[#d0ccc2] transition-colors"
                >
                  Private Concierge
                </Link>
              </li>
            </ul>
          </div>

          {/* Coordinates & Demo Disclosure */}
          <div className="md:col-span-2">
            <h4 className="font-mono text-xs uppercase tracking-[0.25em] text-[#8e8d88] mb-6">
              Coordinates
            </h4>
            <div className="text-xs text-[#8e8d88] font-mono space-y-2">
              <p>21.1702° N, 72.8311° E</p>
              <p>Surat, Gujarat, India</p>
              <p className="pt-2 text-[11px] leading-normal text-[#686763]">
                Fictional demo created by NovaCreatives for luxury real-estate
                portfolio presentation.
              </p>
            </div>
          </div>
        </div>

        {/* Legal & Attribution Bar */}
        <div className="pt-8 flex flex-col md:flex-row items-center justify-between text-xs text-[#8e8d88] font-sans gap-4">
          <p>© 2026 Aurelis Developments. Concept project by NovaCreatives.</p>
          <div className="flex items-center gap-6">
            <Link
              href="/privacy"
              className="hover:text-white transition-colors underline-offset-4 hover:underline"
            >
              Privacy Policy
            </Link>
            <Link
              href="/terms"
              className="hover:text-white transition-colors underline-offset-4 hover:underline"
            >
              Terms & Demo Notice
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
