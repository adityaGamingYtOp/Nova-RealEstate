import React from "react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Navigation } from "@/components/layout/Navigation";
import { Footer } from "@/components/layout/Footer";
import { PROPERTIES } from "@/data/properties";
import {
  MapPin,
  Bed,
  Bath,
  Maximize2,
  Calendar,
  CheckCircle2,
  ArrowLeft,
  ShieldCheck,
  Compass,
  Phone,
  Layers,
  Compass as CompassIcon,
  Clock,
  Sparkles,
} from "lucide-react";
import { Button } from "@/components/ui/Button";

export const instant = false;

export function generateStaticParams() {
  return PROPERTIES.map((property) => ({
    slug: property.id,
  }));
}

interface PropertyDetailPageProps {
  params: Promise<{ slug: string }>;
}

export default async function PropertyDetailPage({ params }: PropertyDetailPageProps) {
  const { slug } = await params;
  const property = PROPERTIES.find((p) => p.id === slug);

  if (!property) {
    notFound();
  }

  return (
    <div className="flex flex-col min-h-screen bg-white text-[#121316]">
      <Navigation />

      <main className="flex-1 pt-28 pb-24 px-6 md:px-12 max-w-7xl mx-auto w-full">
        {/* Back Link */}
        <div className="mb-6">
          <Link
            href="/projects"
            className="inline-flex items-center gap-1.5 text-xs font-mono text-[#9a7b56] hover:underline uppercase tracking-wider"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to All Residences</span>
          </Link>
        </div>

        {/* Hero Image & Headings (matching Ananya Homyz Property.jsx image & title layout) */}
        <div className="space-y-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <span className="text-xs uppercase font-mono tracking-[0.25em] text-[#9a7b56] block mb-1">
                {property.type} • {property.status}
              </span>
              <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl text-[#121316] font-medium">
                {property.title}
              </h1>
              <div className="flex items-center gap-2 text-sm text-[#64676f] mt-2 font-mono">
                <MapPin className="w-4 h-4 text-[#9a7b56]" />
                <span>{property.location}, {property.city}</span>
              </div>
            </div>

            <div className="text-left md:text-right">
              <span className="text-xs text-[#9497a0] uppercase font-mono block">Acquisition Price</span>
              <span className="font-serif text-3xl sm:text-4xl text-[#9a7b56] font-semibold">
                {property.price}
              </span>
            </div>
          </div>

          {/* Large Architectural Photography Frame */}
          <div className="relative aspect-[16/9] w-full rounded-3xl overflow-hidden border border-[#eeece6] shadow-xl bg-[#f4f3ef]">
            <Image
              src={property.image}
              alt={property.title}
              fill
              priority
              sizes="(max-width: 1280px) 100vw, 1200px"
              className="object-cover object-center"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-60" />
            
            <div className="absolute bottom-6 left-6 right-6 flex items-center justify-between text-white">
              <span className="text-xs font-mono uppercase tracking-widest bg-white/20 backdrop-blur-md px-3 py-1.5 rounded-full border border-white/30">
                Architectural Study • Surat, Gujarat
              </span>
              <span className="text-xs font-mono hidden sm:inline-block text-white/80">
                Aurelis Atelier Collection
              </span>
            </div>
          </div>
        </div>

        {/* Two-Column Layout: Details on Left (8 cols), Sticky Booking on Right (4 cols) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 mt-12 items-start">
          
          {/* Left Column (8 cols): Facilities, Narrative, Specs, Highlights & Map */}
          <div className="lg:col-span-8 space-y-10">
            
            {/* Key Architectural Facilities Grid (Directly adapted from Homyz Property.jsx facilities) */}
            <div className="p-6 rounded-2xl bg-[#fbfbf9] border border-[#eeece6] grid grid-cols-2 sm:grid-cols-3 gap-6 text-sm">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-white border border-[#eeece6] flex items-center justify-center text-[#1f3e72] shadow-2xs">
                  <Bed className="w-5 h-5" />
                </div>
                <div>
                  <div className="font-medium text-[#121316]">{property.bedrooms} Bedrooms</div>
                  <div className="text-[11px] text-[#9497a0] font-mono">En-suite Master Suites</div>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-white border border-[#eeece6] flex items-center justify-center text-[#1f3e72] shadow-2xs">
                  <Bath className="w-5 h-5" />
                </div>
                <div>
                  <div className="font-medium text-[#121316]">{property.bathrooms} Bathrooms</div>
                  <div className="text-[11px] text-[#9497a0] font-mono">Custom Travertine</div>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-white border border-[#eeece6] flex items-center justify-center text-[#1f3e72] shadow-2xs">
                  <Maximize2 className="w-5 h-5" />
                </div>
                <div>
                  <div className="font-medium text-[#121316]">{property.area}</div>
                  <div className="text-[11px] text-[#9497a0] font-mono">Super Built-up Area</div>
                </div>
              </div>
            </div>

            {/* Architectural Specifications Table (Refined Phase D Addition) */}
            {property.specs && (
              <div className="p-6 rounded-2xl bg-white border border-[#eeece6] space-y-4">
                <h3 className="font-serif text-xl text-[#121316] flex items-center gap-2">
                  <Layers className="w-4 h-4 text-[#9a7b56]" />
                  <span>Technical & Spatial Specifications</span>
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                  {property.specs.facing && (
                    <div className="p-3 rounded-xl bg-[#fbfbf9] border border-[#eeece6] flex justify-between items-center">
                      <span className="text-[#64676f] uppercase font-mono text-[11px]">Orientation:</span>
                      <span className="font-medium text-[#121316]">{property.specs.facing}</span>
                    </div>
                  )}
                  {property.specs.floorLevel && (
                    <div className="p-3 rounded-xl bg-[#fbfbf9] border border-[#eeece6] flex justify-between items-center">
                      <span className="text-[#64676f] uppercase font-mono text-[11px]">Vertical Tier:</span>
                      <span className="font-medium text-[#121316]">{property.specs.floorLevel}</span>
                    </div>
                  )}
                  {property.specs.carParking && (
                    <div className="p-3 rounded-xl bg-[#fbfbf9] border border-[#eeece6] flex justify-between items-center">
                      <span className="text-[#64676f] uppercase font-mono text-[11px]">Vehicular Bays:</span>
                      <span className="font-medium text-[#121316]">{property.specs.carParking}</span>
                    </div>
                  )}
                  {property.specs.ceilingHeight && (
                    <div className="p-3 rounded-xl bg-[#fbfbf9] border border-[#eeece6] flex justify-between items-center">
                      <span className="text-[#64676f] uppercase font-mono text-[11px]">Ceiling Volume:</span>
                      <span className="font-medium text-[#121316]">{property.specs.ceilingHeight}</span>
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* Architectural Narrative Description */}
            <div className="space-y-4">
              <h2 className="font-serif text-2xl text-[#121316]">
                Architectural Rationale & Spatial Design
              </h2>
              <p className="text-sm sm:text-base text-[#64676f] leading-relaxed">
                {property.description}
              </p>
              <p className="text-sm text-[#64676f] leading-relaxed">
                Designed to maximize cross-ventilation against the Arabian Sea breeze, this residence incorporates thermal limestone cladding that reduces solar heat gain by 32%, ensuring natural passive cooling throughout Gujarat’s peak summer cycles.
              </p>
            </div>

            {/* Highlights & Features Checklist */}
            <div className="space-y-4 pt-4 border-t border-[#eeece6]">
              <h3 className="font-serif text-xl text-[#121316]">
                Key Highlights & Inclusions
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {property.highlights.map((highlight) => (
                  <div
                    key={highlight}
                    className="flex items-center gap-2.5 p-3 rounded-xl bg-[#fbfbf9] border border-[#eeece6] text-xs text-[#121316] font-medium"
                  >
                    <CheckCircle2 className="w-4 h-4 text-[#9a7b56] shrink-0" />
                    <span>{highlight}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Enclave Map Representation (adapted from Homyz Map component) */}
            <div className="space-y-4 pt-4 border-t border-[#eeece6]">
              <div className="flex items-center justify-between">
                <h3 className="font-serif text-xl text-[#121316]">
                  Enclave Map & Surrounding Context
                </h3>
                <span className="text-xs font-mono text-[#9a7b56]">Dumas Coastal Sector</span>
              </div>
              <div className="p-6 rounded-2xl bg-[#fbfbf9] border border-[#ded9cf] space-y-4">
                <div className="aspect-[16/7] rounded-xl bg-[#f4f3ef] border border-[#eeece6] flex flex-col items-center justify-center text-center p-6 text-xs text-[#64676f]">
                  <Compass className="w-8 h-8 text-[#9a7b56] mb-2 opacity-80" />
                  <span className="font-mono text-[#121316] font-semibold">Coordinates: 21.1702° N, 72.8311° E</span>
                  <span className="mt-1">Private Gated Estate • Dumas Road, Surat, Gujarat 395007</span>
                </div>
                <div className="grid grid-cols-3 gap-2 text-center text-[11px] font-mono text-[#64676f]">
                  <div className="p-2 rounded-lg bg-white border border-[#eeece6]">
                    <span className="font-semibold block text-[#121316]">12 Mins</span>
                    <span>Surat Airport</span>
                  </div>
                  <div className="p-2 rounded-lg bg-white border border-[#eeece6]">
                    <span className="font-semibold block text-[#121316]">8 Mins</span>
                    <span>VR Mall / Magdalla</span>
                  </div>
                  <div className="p-2 rounded-lg bg-white border border-[#eeece6]">
                    <span className="font-semibold block text-[#121316]">20 Mins</span>
                    <span>Diamond Bourse</span>
                  </div>
                </div>
              </div>
            </div>

          </div>

          {/* Right Column (4 cols): Sticky Booking & Inquiry Card (adapted from Homyz Booking Modal trigger) */}
          <div className="lg:col-span-4 sticky top-28 space-y-6">
            <div className="p-6 rounded-3xl bg-[#fbfbf9] border border-[#ded9cf] shadow-lg space-y-6">
              <div>
                <span className="text-[11px] uppercase font-mono tracking-widest text-[#9a7b56] block">
                  Private Acquisition Inquiry
                </span>
                <h3 className="font-serif text-2xl text-[#121316] mt-1">
                  Schedule Private Site Walkthrough
                </h3>
                <p className="text-xs text-[#64676f] mt-1.5 leading-relaxed">
                  Confidential guided tour of the residence grounds, architectural scale mockups, and materials salon.
                </p>
              </div>

              <div className="p-4 rounded-xl bg-white border border-[#eeece6] space-y-2 text-xs">
                <div className="flex justify-between">
                  <span className="text-[#64676f]">Status:</span>
                  <span className="font-semibold text-[#121316]">{property.status}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#64676f]">Indicative Price:</span>
                  <span className="font-mono font-semibold text-[#9a7b56]">{property.price}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#64676f]">Possession:</span>
                  <span className="font-mono text-[#121316]">
                    {property.specs?.possession || "Commencing Q4 2026"}
                  </span>
                </div>
              </div>

              <div className="space-y-3 pt-2">
                <Link href="/contact" className="w-full block">
                  <Button variant="primary" size="md" className="w-full bg-[#121316] hover:bg-[#9a7b56] text-xs">
                    <Calendar className="w-4 h-4 mr-2" />
                    <span>Book Private Viewing</span>
                  </Button>
                </Link>

                <a
                  href="tel:+912612984400"
                  className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl border border-[#ded9cf] text-xs font-mono tracking-wider text-[#121316] hover:bg-white hover:border-[#121316] transition-colors"
                >
                  <Phone className="w-3.5 h-3.5 text-[#9a7b56]" />
                  <span>Call Concierge (+91 261 298 4400)</span>
                </a>
              </div>

              <div className="pt-2 border-t border-[#eeece6] text-[11px] text-[#9497a0] font-mono text-center flex items-center justify-center gap-1.5">
                <ShieldCheck className="w-3.5 h-3.5 text-[#ff6200]" />
                <span>Illustrative Concept Listing • NovaCreatives Demo</span>
              </div>
            </div>
          </div>

        </div>
      </main>

      <Footer />
    </div>
  );
}
