"use client";

import React, { useState } from "react";
import { Navigation } from "@/components/layout/Navigation";
import { Footer } from "@/components/layout/Footer";
import { Hero } from "@/components/home/Hero";
import { Companies } from "@/components/home/Companies";
import { PropertyCard } from "@/components/ui/PropertyCard";
import { ValueSection } from "@/components/home/ValueSection";
import { ContactSection } from "@/components/home/ContactSection";
import { GetStarted } from "@/components/home/GetStarted";
import { BookingModal } from "@/components/ui/BookingModal";
import { GsapProvider } from "@/components/animation/GsapProvider";
import { PROPERTIES, Property } from "@/data/properties";
import { Building2, MapPin, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { useFavorites } from "@/context/FavoritesContext";

export default function Home() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedType, setSelectedType] = useState("All");
  const { favorites, toggleFavorite, favoritesCount } = useFavorites();
  const [selectedPropertyForViewing, setSelectedPropertyForViewing] = useState<Property | null>(null);
  const [isBookingModalOpen, setIsBookingModalOpen] = useState(false);

  // Open booking modal
  const handleOpenBooking = (property: Property) => {
    setSelectedPropertyForViewing(property);
    setIsBookingModalOpen(true);
  };

  // Filter properties based on search query & type filter
  const filteredProperties = PROPERTIES.filter((property) => {
    const matchesType =
      selectedType === "All" || property.type.toLowerCase() === selectedType.toLowerCase();
    const query = searchQuery.toLowerCase().trim();
    const matchesQuery =
      query === "" ||
      property.title.toLowerCase().includes(query) ||
      property.location.toLowerCase().includes(query) ||
      property.city.toLowerCase().includes(query) ||
      property.type.toLowerCase().includes(query);
    return matchesType && matchesQuery;
  });

  return (
    <div className="flex flex-col min-h-screen bg-white text-[#121316]">
      {/* Crisp White Navigation with Live Favorites Count */}
      <Navigation favoritesCount={favorites.length} />

      <GsapProvider>
        <main id="main-content" className="flex-1">
        {/* White Premium Hero with Integrated Search & Stats (adapted from Homyz Hero) */}
        <Hero
          searchQuery={searchQuery}
          setSearchQuery={setSearchQuery}
          selectedType={selectedType}
          setSelectedType={setSelectedType}
          onSearchSubmit={() => {
            const el = document.getElementById("residencies");
            if (el) el.scrollIntoView({ behavior: "smooth" });
          }}
        />

        {/* Institutional Partners / Credentials (adapted from Homyz Companies) */}
        <Companies />

        {/* Primary Residencies Showcase (Directly adapted from Ananya Homyz Residencies & PropertyCard) */}
        <section id="residencies" className="py-20 md:py-28 px-6 md:px-12 max-w-7xl mx-auto">
          {/* Section Heading & Category Filter Header */}
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-12 border-b border-[#eeece6]">
            <div>
              <span className="text-xs uppercase font-mono tracking-[0.25em] text-[#9a7b56] block mb-2">
                01 / Best Choices
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl text-[#121316] font-medium leading-tight">
                Popular Residencies.
              </h2>
              <p className="text-sm sm:text-base text-[#64676f] mt-2 max-w-lg">
                Fourteen bespoke architectural estates available for private ownership across Surat’s premier coastal and riverside enclaves.
              </p>
            </div>

            {/* Quick Type Filter Tabs */}
            <div className="flex flex-wrap items-center gap-2">
              {["All", "Villa", "Penthouse", "Pavilion"].map((type) => (
                <button
                  key={type}
                  onClick={() => setSelectedType(type)}
                  className={`px-4 py-2 rounded-xl text-xs font-mono tracking-wider uppercase transition-all cursor-pointer ${
                    selectedType === type
                      ? "bg-[#121316] text-white shadow-sm"
                      : "bg-[#f4f3ef] text-[#64676f] hover:bg-[#eeece6] hover:text-[#121316]"
                  }`}
                >
                  {type}
                </button>
              ))}
            </div>
          </div>

          {/* Properties Grid */}
          {filteredProperties.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 pt-10">
              {filteredProperties.map((property) => (
                <PropertyCard
                  key={property.id}
                  property={property}
                  isFavorite={favorites.includes(property.id)}
                  onToggleFavorite={toggleFavorite}
                  onBookViewing={handleOpenBooking}
                />
              ))}
            </div>
          ) : (
            <div className="py-20 text-center space-y-4 bg-[#fbfbf9] rounded-3xl border border-[#eeece6] mt-8">
              <Building2 className="w-12 h-12 text-[#9a7b56] mx-auto opacity-70" />
              <h3 className="font-serif text-2xl text-[#121316]">
                No Residences Match Your Criteria
              </h3>
              <p className="text-sm text-[#64676f] max-w-md mx-auto">
                We could not find any properties matching "{searchQuery}" under "{selectedType}". Try selecting "All" or resetting your search.
              </p>
              <div className="pt-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => {
                    setSearchQuery("");
                    setSelectedType("All");
                  }}
                  className="text-xs border-[#ded9cf]"
                >
                  Reset All Filters
                </Button>
              </div>
            </div>
          )}

          {/* Serein Residences Callout Banner (Connecting back to flagship developer story) */}
          <div className="mt-16 p-8 sm:p-10 rounded-3xl bg-gradient-to-r from-[#121316] to-[#25282d] text-white relative overflow-hidden shadow-xl">
            <div className="relative z-10 max-w-2xl space-y-4">
              <span className="text-[11px] uppercase font-mono tracking-widest text-[#bca07e]">
                Developer Flagship
              </span>
              <h3 className="font-serif text-2xl sm:text-3xl md:text-4xl font-medium">
                Serein Residences • The Pinnacle of Dumas Coast
              </h3>
              <p className="text-sm text-[#ded9cf] leading-relaxed">
                A limited edition of 14 multi-level sky villas with deep limestone loggias and private stepwell courtyards. Handover commencing Q4 2026.
              </p>
              <div className="pt-2 flex flex-wrap gap-4">
                <Button
                  variant="primary"
                  size="md"
                  onClick={() => {
                    const serein = PROPERTIES.find((p) => p.id === "serein-residences");
                    if (serein) handleOpenBooking(serein);
                  }}
                  className="bg-white text-[#121316] hover:bg-[#f4f3ef] border-white text-xs"
                >
                  Book Priority Private Tour
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* Value Section (Accordion based on Homyz Value Component) */}
        <ValueSection />

        {/* Interactive Contact Modes Section (adapted from Homyz Contact Component) */}
        <ContactSection />

        {/* Location & Surrounding Enclaves Section */}
        <section id="location" className="py-20 md:py-24 px-6 md:px-12 max-w-7xl mx-auto border-b border-[#eeece6]">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-5 space-y-6">
              <span className="text-xs uppercase font-mono tracking-[0.25em] text-[#9a7b56] block">
                03 / Prime Addresses
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl text-[#121316] font-medium leading-tight">
                Surat’s Most Coveted Coastal & Riverfront Pockets.
              </h2>
              <p className="text-sm sm:text-base text-[#64676f] leading-relaxed">
                Strategically positioned in low-density, quiet residential sectors with convenient access to the airport, diamond hub, and pristine coastline.
              </p>
              <div className="space-y-3 pt-2">
                <div className="p-3.5 rounded-xl bg-[#fbfbf9] border border-[#eeece6] flex items-center justify-between text-xs">
                  <span className="font-medium text-[#121316]">Dumas Coastal Belt</span>
                  <span className="text-[#9a7b56] font-mono">12 Mins to Airport</span>
                </div>
                <div className="p-3.5 rounded-xl bg-[#fbfbf9] border border-[#eeece6] flex items-center justify-between text-xs">
                  <span className="font-medium text-[#121316]">Tapi Riverfront Promenade</span>
                  <span className="text-[#9a7b56] font-mono">Direct Water Access</span>
                </div>
                <div className="p-3.5 rounded-xl bg-[#fbfbf9] border border-[#eeece6] flex items-center justify-between text-xs">
                  <span className="font-medium text-[#121316]">Vesu Elite Gated Enclave</span>
                  <span className="text-[#9a7b56] font-mono">International Schools</span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7 bg-[#fbfbf9] rounded-3xl border border-[#ded9cf] p-8 sm:p-10 shadow-sm relative overflow-hidden">
              <div className="space-y-6">
                <div className="flex items-center gap-3 text-xs font-mono text-[#9a7b56] tracking-wider uppercase">
                  <MapPin className="w-4 h-4" />
                  <span>Geographic Telemetry • 21.1702° N, 72.8311° E</span>
                </div>
                <h3 className="font-serif text-2xl text-[#121316]">
                  A Sanctuary Anchored in Privacy
                </h3>
                <p className="text-sm text-[#64676f] leading-relaxed">
                  Every Aurelis location is selected based on three criteria: acoustic tranquility, unobstructed natural vistas, and enduring land appreciation.
                </p>
                <div className="pt-4 border-t border-[#eeece6] flex items-center justify-between text-xs text-[#9497a0] font-mono">
                  <span>CURATED BY NOVACREATIVES</span>
                  <span>SURAT, GUJARAT</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Get Started / Newsletter Subscription (adapted from Homyz GetStarted) */}
        <GetStarted />
      </main>
      </GsapProvider>

      {/* Statement Footer */}
      <Footer />

      {/* Private Site Viewing Booking Modal */}
      <BookingModal
        property={selectedPropertyForViewing}
        isOpen={isBookingModalOpen}
        onClose={() => setIsBookingModalOpen(false)}
      />
    </div>
  );
}
