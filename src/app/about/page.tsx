import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Navigation } from "@/components/layout/Navigation";
import { Footer } from "@/components/layout/Footer";
import { ShieldCheck, Award, Compass, Sparkles, Building2, Users } from "lucide-react";
import { Button } from "@/components/ui/Button";

export default function AboutPage() {
  return (
    <div className="flex flex-col min-h-screen bg-white text-[#121316]">
      <Navigation />

      <main className="flex-1 pt-28 pb-24 px-6 md:px-12 max-w-7xl mx-auto w-full">
        {/* Editorial Header */}
        <div className="max-w-3xl space-y-4 mb-16">
          <span className="text-xs uppercase font-mono tracking-[0.25em] text-[#9a7b56] block">
            About Aurelis Developments
          </span>
          <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl text-[#121316] font-medium leading-[1.15]">
            Crafting Enduring Sanctuaries for Surat’s Cultural Elite.
          </h1>
          <p className="text-base sm:text-lg text-[#64676f] leading-relaxed pt-2">
            Founded with a conviction that luxury in coastal Gujarat is defined by light, airflow, stone permanence, and acoustic sanctuary—not fleeting decorative excess.
          </p>
        </div>

        {/* Philosophy Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 py-12 border-y border-[#eeece6]">
          <div className="space-y-3">
            <span className="text-xs font-mono text-[#9a7b56] uppercase tracking-wider">01 / Materiality</span>
            <h3 className="font-serif text-2xl text-[#121316]">Pristine Limestone & Sandstone</h3>
            <p className="text-sm text-[#64676f] leading-relaxed">
              We source raw Dhrangadhra stone from historic quarries in Gujarat, pairing it with low-iron fluted glass to craft facades that age gracefully against marine salt air.
            </p>
          </div>

          <div className="space-y-3">
            <span className="text-xs font-mono text-[#9a7b56] uppercase tracking-wider">02 / Passive Microclimates</span>
            <h3 className="font-serif text-2xl text-[#121316]">Biophilic Courtyard Design</h3>
            <p className="text-sm text-[#64676f] leading-relaxed">
              Every sky villa incorporates traditional stepwell air circulation mechanics, cooling living spaces by 4-6 degrees naturally while framing open tropical courtyards.
            </p>
          </div>

          <div className="space-y-3">
            <span className="text-xs font-mono text-[#9a7b56] uppercase tracking-wider">03 / Privacy First</span>
            <h3 className="font-serif text-2xl text-[#121316]">Low-Density Exclusivity</h3>
            <p className="text-sm text-[#64676f] leading-relaxed">
              We build no more than 14 to 20 residences per master enclave. No crowded corridors, no compromised views, and dedicated private access cores.
            </p>
          </div>
        </div>

        {/* Visual Showcase Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center py-20 border-b border-[#eeece6]">
          <div className="lg:col-span-6 relative aspect-[4/3] rounded-3xl overflow-hidden bg-[#f4f3ef] border border-[#eeece6] shadow-xl">
            <Image
              src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=1200&auto=format&fit=crop"
              alt="Aurelis Architectural Studio Surat"
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
          </div>

          <div className="lg:col-span-6 space-y-6">
            <span className="text-xs uppercase font-mono tracking-[0.25em] text-[#9a7b56] block">
              Architectural Lineage
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl text-[#121316] font-medium leading-tight">
              An Architectural Atelier Dedicated to Restraint.
            </h2>
            <p className="text-sm sm:text-base text-[#64676f] leading-relaxed">
              Our multidisciplinary team of structural engineers, landscape architects, and spatial designers collaborates exclusively on limited editions. Every project is conceived as an heirloom asset intended to be cherished across generations.
            </p>
            <div className="grid grid-cols-2 gap-6 pt-4 text-xs font-mono text-[#64676f]">
              <div className="p-4 rounded-xl bg-[#fbfbf9] border border-[#eeece6]">
                <span className="font-serif text-2xl text-[#121316] block font-semibold">14 Estates</span>
                <span className="text-[#9a7b56]">Curated Handover 2026</span>
              </div>
              <div className="p-4 rounded-xl bg-[#fbfbf9] border border-[#eeece6]">
                <span className="font-serif text-2xl text-[#121316] block font-semibold">Biophilic Design</span>
                <span className="text-[#ff6200]">Passive Cooling Model</span>
              </div>
            </div>
          </div>
        </div>

        {/* Call to Action */}
        <div className="pt-20 text-center space-y-6 max-w-xl mx-auto">
          <h2 className="font-serif text-3xl text-[#121316]">
            Begin Your Private Discovery
          </h2>
          <p className="text-sm text-[#64676f]">
            Schedule an appointment at our Dumas Coast studio to review physical blueprints, scale massing models, and finish samples.
          </p>
          <div className="flex justify-center gap-4">
            <Link href="/contact">
              <Button variant="primary" size="md" className="bg-[#121316] text-xs">
                Inquire with Concierge
              </Button>
            </Link>
            <Link href="/projects">
              <Button variant="outline" size="md" className="border-[#ded9cf] text-xs">
                View All Residences
              </Button>
            </Link>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
