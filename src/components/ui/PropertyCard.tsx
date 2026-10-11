"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Heart, MapPin, Bed, Bath, Maximize2, Calendar } from "lucide-react";
import { Property } from "@/data/properties";
import { Button } from "@/components/ui/Button";

interface PropertyCardProps {
  property: Property;
  isFavorite: boolean;
  onToggleFavorite: (id: string) => void;
  onBookViewing: (property: Property) => void;
}

export function PropertyCard({
  property,
  isFavorite,
  onToggleFavorite,
  onBookViewing,
}: PropertyCardProps) {
  const [imageLoaded, setImageLoaded] = useState(false);

  return (
    <div className="scroll-reveal-card bg-white rounded-2xl border border-[#eeece6] overflow-hidden transition-all duration-300 hover:shadow-[0_20px_40px_rgba(136,160,255,0.18)] hover:-translate-y-1.5 flex flex-col group relative">
      
      {/* Property Thumbnail & Overlay Badges */}
      <div className="relative aspect-[16/10] overflow-hidden bg-[#f4f3ef]">
        <Image
          src={property.image}
          alt={property.title}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className={`object-cover object-center group-hover:scale-105 transition-transform duration-700 ease-out ${
            imageLoaded ? "opacity-100" : "opacity-0"
          }`}
          onLoad={() => setImageLoaded(true)}
        />
        
        {/* Soft bottom vignette for contrast */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-60" />

        {/* Status & Type Badges */}
        <div className="absolute top-3.5 left-3.5 flex items-center gap-2">
          <span className="px-2.5 py-1 rounded-md text-[11px] font-mono uppercase tracking-wider bg-white/95 text-[#121316] font-medium shadow-sm backdrop-blur-sm">
            {property.type}
          </span>
          <span className="px-2.5 py-1 rounded-md text-[11px] font-mono uppercase tracking-wider bg-[#1f3e72]/90 text-white font-medium shadow-sm backdrop-blur-sm">
            {property.status}
          </span>
        </div>

        {/* Favorite Heart Button matching Homyz Heart.jsx (#fa3e5f active, white inactive) */}
        <button
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
            onToggleFavorite(property.id);
          }}
          className="absolute top-3.5 right-3.5 w-9 h-9 rounded-full flex items-center justify-center transition-transform hover:scale-110 cursor-pointer backdrop-blur-md shadow-md z-10"
          aria-label={isFavorite ? `Remove ${property.title} from favorites` : `Save ${property.title} to favorites`}
        >
          <Heart
            className={`w-5 h-5 transition-colors ${
              isFavorite
                ? "fill-[#fa3e5f] text-[#fa3e5f]"
                : "text-white fill-black/20 hover:text-white"
            }`}
          />
        </button>

        {/* Price Tag in Bottom Corner matching Homyz .r-price */}
        <div className="absolute bottom-3.5 left-3.5">
          <span className="text-white font-serif text-xl sm:text-2xl font-semibold drop-shadow-md">
            <span className="text-[#ff9233] mr-1">$</span>
            {property.price.replace("₹ ", "")}
          </span>
        </div>
      </div>

      {/* Property Details Body matching Homyz .r-card */}
      <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between">
        <div>
          {/* Location */}
          <div className="flex items-center gap-1.5 text-xs text-[#64676f] font-mono uppercase tracking-wider mb-2">
            <MapPin className="w-3.5 h-3.5 text-[#ff6200]" />
            <span>{property.location}</span>
          </div>

          {/* Title */}
          <h3 className="font-serif text-xl text-[#121316] font-medium group-hover:text-[#1f3e72] transition-colors mb-2">
            {property.title}
          </h3>

          {/* Short Tagline */}
          <p className="text-xs text-[#64676f] line-clamp-2 leading-relaxed mb-4">
            {property.tagline}
          </p>

          {/* Specifications Grid */}
          <div className="grid grid-cols-3 gap-2 py-3 border-y border-[#eeece6] text-xs text-[#64676f]">
            <div className="flex items-center gap-1.5">
              <Bed className="w-4 h-4 text-[#9497a0]" />
              <span>{property.bedrooms} Beds</span>
            </div>
            <div className="flex items-center gap-1.5">
              <Bath className="w-4 h-4 text-[#9497a0]" />
              <span>{property.bathrooms} Baths</span>
            </div>
            <div className="flex items-center gap-1.5">
              <Maximize2 className="w-4 h-4 text-[#9497a0]" />
              <span>{property.area}</span>
            </div>
          </div>
        </div>

        {/* Action Row */}
        <div className="pt-5 flex items-center gap-2.5">
          <Button
            variant="outline"
            size="sm"
            onClick={(e) => {
              e.stopPropagation();
              onBookViewing(property);
            }}
            className="flex-1 text-xs border-[#ded9cf] hover:border-[#1f3e72] hover:bg-[#1f3e72] hover:text-white"
          >
            <Calendar className="w-3.5 h-3.5 mr-1.5 opacity-70" />
            <span>Book Visit</span>
          </Button>

          <Link
            href={`/projects/${property.id}`}
            className="px-4 py-2 text-xs uppercase font-medium tracking-wider text-[#121316] hover:text-[#ff6200] transition-colors"
          >
            Explore
          </Link>
        </div>
      </div>

    </div>
  );
}
