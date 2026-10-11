"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Navigation } from "@/components/layout/Navigation";
import { Footer } from "@/components/layout/Footer";
import { PropertyCard } from "@/components/ui/PropertyCard";
import { BookingModal } from "@/components/ui/BookingModal";
import { GsapProvider } from "@/components/animation/GsapProvider";
import { PROPERTIES, Property } from "@/data/properties";
import { Search, MapPin, SlidersHorizontal, Building2, ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { useFavorites } from "@/context/FavoritesContext";

export default function ProjectsPage() {
  const [filter, setFilter] = useState("");
  const [selectedType, setSelectedType] = useState("All");
  const [sortBy, setSortBy] = useState("default");
  const { favorites, toggleFavorite, favoritesCount } = useFavorites();
  const [selectedPropertyForViewing, setSelectedPropertyForViewing] = useState<Property | null>(null);
  const [isBookingModalOpen, setIsBookingModalOpen] = useState(false);

  const handleOpenBooking = (property: Property) => {
    setSelectedPropertyForViewing(property);
    setIsBookingModalOpen(true);
  };

  const filteredProperties = PROPERTIES.filter((property) => {
    const matchesType =
      selectedType === "All" || property.type.toLowerCase() === selectedType.toLowerCase();
    const query = filter.toLowerCase().trim();
    const matchesQuery =
      query === "" ||
      property.title.toLowerCase().includes(query) ||
      property.location.toLowerCase().includes(query) ||
      property.city.toLowerCase().includes(query);
    return matchesType && matchesQuery;
  }).sort((a, b) => {
    if (sortBy === "price-asc") return a.rawPrice - b.rawPrice;
    if (sortBy === "price-desc") return b.rawPrice - a.rawPrice;
    return 0;
  });

  return (
    <div className="flex flex-col min-h-screen bg-white text-[#121316]">
      <Navigation favoritesCount={favorites.length} />

      <GsapProvider>
        <main className="flex-1 pt-28 pb-24 px-6 md:px-12 max-w-7xl mx-auto w-full">
        {/* Header Breadcrumb & Title */}
        <div className="space-y-3 mb-10">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-xs font-mono text-[#9a7b56] hover:underline uppercase tracking-wider"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Return to Sanctuary Overview</span>
          </Link>
          <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl text-[#121316] font-medium">
            Property Catalog & Residences.
          </h1>
          <p className="text-sm sm:text-base text-[#64676f] max-w-xl">
            Explore all available architectural estates, private villas, and penthouses in Surat with full specifications.
          </p>
        </div>

        {/* Filter Bar (matching Ananya Homyz SearchBar + Filter controls) */}
        <div className="p-4 rounded-2xl bg-[#fbfbf9] border border-[#eeece6] shadow-xs mb-10 flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4">
          {/* Search Input */}
          <div className="flex items-center gap-3 px-3 py-2 bg-white rounded-xl border border-[#ded9cf] flex-1 max-w-md">
            <Search className="w-4 h-4 text-[#9a7b56] shrink-0" />
            <input
              type="text"
              placeholder="Search by title or enclave (Dumas, Vesu, Adajan)..."
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
              className="w-full text-xs text-[#121316] placeholder-[#9497a0] bg-transparent focus:outline-none"
            />
          </div>

          {/* Type Buttons & Sort Filter */}
          <div className="flex flex-wrap items-center gap-3">
            <div className="flex items-center gap-1.5">
              {["All", "Villa", "Penthouse", "Pavilion"].map((type) => (
                <button
                  key={type}
                  onClick={() => setSelectedType(type)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-mono tracking-wider uppercase transition-colors cursor-pointer ${
                    selectedType === type
                      ? "bg-[#121316] text-white"
                      : "bg-white text-[#64676f] border border-[#eeece6] hover:bg-[#f4f3ef]"
                  }`}
                >
                  {type}
                </button>
              ))}
            </div>

            <div className="h-6 w-[1px] bg-[#eeece6] hidden sm:block" />

            {/* Sort Dropdown */}
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="px-3 py-1.5 rounded-lg text-xs font-mono uppercase tracking-wider bg-white border border-[#eeece6] text-[#121316] focus:outline-none cursor-pointer"
            >
              <option value="default">Sort by: Curated</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
            </select>
          </div>
        </div>

        {/* Grid of Property Cards */}
        {filteredProperties.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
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
          <div className="py-20 text-center space-y-4 bg-[#fbfbf9] rounded-3xl border border-[#eeece6]">
            <Building2 className="w-12 h-12 text-[#9a7b56] mx-auto opacity-70" />
            <h3 className="font-serif text-2xl text-[#121316]">
              No Residences Match Your Criteria
            </h3>
            <p className="text-sm text-[#64676f] max-w-md mx-auto">
              Try resetting your search query or choosing another property category.
            </p>
            <div className="pt-2">
              <Button
                variant="outline"
                size="sm"
                onClick={() => {
                  setFilter("");
                  setSelectedType("All");
                  setSortBy("default");
                }}
                className="text-xs border-[#ded9cf]"
              >
                Reset All Filters
              </Button>
            </div>
          </div>
        )}
      </main>
      </GsapProvider>

      <Footer />

      <BookingModal
        property={selectedPropertyForViewing}
        isOpen={isBookingModalOpen}
        onClose={() => setIsBookingModalOpen(false)}
      />
    </div>
  );
}
