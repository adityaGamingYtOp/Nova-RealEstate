export interface Property {
  id: string;
  title: string;
  tagline: string;
  price: string;
  rawPrice: number;
  location: string;
  city: string;
  type: "Villa" | "Penthouse" | "Pavilion" | "Apartment";
  status: "Available" | "Under Construction" | "Sold Out";
  bedrooms: number;
  bathrooms: number;
  area: string;
  image: string;
  featured?: boolean;
  description: string;
  highlights: string[];
  specs?: {
    facing?: string;
    floorLevel?: string;
    carParking?: string;
    possession?: string;
    ceilingHeight?: string;
  };
}

export const PROPERTIES: Property[] = [
  {
    id: "serein-residences",
    title: "Serein Residences",
    tagline: "Sculptural limestone sky villas overlooking Tapi riverfront",
    price: "₹ 8.5 – 14.2 Cr",
    rawPrice: 85000000,
    location: "Dumas Road, Surat",
    city: "Surat",
    type: "Penthouse",
    status: "Available",
    bedrooms: 5,
    bathrooms: 6,
    area: "8,400 sq.ft",
    image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=1600&auto=format&fit=crop",
    featured: true,
    description: "Fourteen bespoke multi-level sky villas sculpted from native Dhrangadhra sandstone and fluted glass. Thoughtfully engineered for Surat’s coastal microclimate with deep shaded verandas.",
    highlights: ["Private Lap Pool", "Double-height Stepwell Court", "Automated Smart Shading", "4 Dedicated Car Bays"],
    specs: {
      facing: "North-West (River Tapi Vista)",
      floorLevel: "Levels 24 – 26 (Triplex Penthouse)",
      carParking: "4 Covered Basement Bays",
      possession: "Q4 2026 (Demo Handover)",
      ceilingHeight: "3.8m Finished Floor to Ceiling",
    },
  },
  {
    id: "the-veridian-villas",
    title: "The Veridian Pavilion",
    tagline: "Nature-first biophilic gated residences surrounded by mango groves",
    price: "₹ 6.2 – 9.8 Cr",
    rawPrice: 62000000,
    location: "Vesu Canal Road, Surat",
    city: "Surat",
    type: "Villa",
    status: "Under Construction",
    bedrooms: 4,
    bathrooms: 5,
    area: "6,200 sq.ft",
    image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?q=80&w=1600&auto=format&fit=crop",
    featured: true,
    description: "Set across three acres of landscaped orchards, The Veridian embraces a clean white-on-limestone modernist silhouette with courtyards designed for cross ventilation.",
    highlights: ["Private Zen Courtyard", "Thermal Travertine Floors", "Solar Microgrid", "Private Terrace Garden"],
    specs: {
      facing: "East (Vastu Compliant Morning Sun)",
      floorLevel: "G + 2 Independent Villa",
      carParking: "3 Covered Car Portico",
      possession: "Q2 2027 (Demo Handover)",
      ceilingHeight: "3.6m Clear Volume",
    },
  },
  {
    id: "albus-coastal-estate",
    title: "Albus Coastal Estate",
    tagline: "Minimalist white pavilion residence with infinity reflecting pool",
    price: "₹ 11.5 Cr",
    rawPrice: 115000000,
    location: "Sultanpur Coast, Dumas",
    city: "Surat",
    type: "Villa",
    status: "Available",
    bedrooms: 5,
    bathrooms: 6,
    area: "9,600 sq.ft",
    image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?q=80&w=1600&auto=format&fit=crop",
    featured: true,
    description: "Inspired by pure Mediterranean and coastal tropical modernism, Albus features pristine chalk-white masonry, expansive floor-to-ceiling glass, and shaded oceanward pergolas.",
    highlights: ["Private Infinity Pool", "Separate Staff Quarters", "Direct Coastal Access", "Wine Cellar & Tasting Room"],
    specs: {
      facing: "South-West (Arabian Sea Horizon)",
      floorLevel: "G + 1 Coastal Sanctuary",
      carParking: "5 Dedicated Vehicle Bays",
      possession: "Immediate (Ready Demo Estate)",
      ceilingHeight: "4.2m Double Volume Salon",
    },
  },
  {
    id: "lumina-sky-mansion",
    title: "Lumina Sky Mansion",
    tagline: "Full-floor glass penthouse atop Surat's most exclusive tower",
    price: "₹ 13.8 Cr",
    rawPrice: 138000000,
    location: "City Light, Surat",
    city: "Surat",
    type: "Penthouse",
    status: "Available",
    bedrooms: 4,
    bathrooms: 5,
    area: "7,800 sq.ft",
    image: "https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?q=80&w=1600&auto=format&fit=crop",
    featured: false,
    description: "A triumph of modern engineering featuring 360-degree unobstructed horizon views, private elevator foyer, and a 1,200 sq.ft wraparound entertaining deck.",
    highlights: ["Private High-speed Lift", "Italian Boffi Kitchen", "Acoustically Treated Suite", "Wrap-around Skyline Terrace"],
    specs: {
      facing: "360-Degree Panoramic Horizon",
      floorLevel: "Level 32 (Exclusive Top Tier)",
      carParking: "4 High-Bay EV Charging Bays",
      possession: "Q3 2026 (Demo Handover)",
      ceilingHeight: "3.9m Acoustic Glazed Envelope",
    },
  },
  {
    id: "pavilions-on-tapi",
    title: "Pavilions on Tapi",
    tagline: "Serene riverfront residences with private boat dock access",
    price: "₹ 7.4 – 10.5 Cr",
    rawPrice: 74000000,
    location: "Adajan Riverfront, Surat",
    city: "Surat",
    type: "Pavilion",
    status: "Under Construction",
    bedrooms: 4,
    bathrooms: 4,
    area: "5,400 sq.ft",
    image: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?q=80&w=1600&auto=format&fit=crop",
    featured: true,
    description: "Situated right alongside the gentle curve of the Tapi River, these low-density pavilions blend raw board-formed concrete with bleached ash wood and water reflections.",
    highlights: ["Riverfront Promenade", "Private Boat Slip", "Hydroponic Garden Pergola", "Concierge Butler Service"],
    specs: {
      facing: "North (Direct Riverbank Frontage)",
      floorLevel: "G + 1 Water Pavilion",
      carParking: "3 Covered Parking Bays",
      possession: "Q1 2027 (Demo Handover)",
      ceilingHeight: "3.5m Timber Louvered Ceiling",
    },
  },
  {
    id: "palais-blanc-residence",
    title: "Palais Blanc Residence",
    tagline: "Ultra-crisp geometric white residence with sculptural spiral staircase",
    price: "₹ 9.1 Cr",
    rawPrice: 91000000,
    location: "Piplod Elite Enclave, Surat",
    city: "Surat",
    type: "Villa",
    status: "Available",
    bedrooms: 4,
    bathrooms: 5,
    area: "6,900 sq.ft",
    image: "https://images.unsplash.com/photo-1613490493576-7fde63acd811?q=80&w=1600&auto=format&fit=crop",
    featured: false,
    description: "Designed for collectors and connoisseurs, Palais Blanc presents an immaculate gallery aesthetic: high ceilings, museum-grade lighting, and an inner contemplation court.",
    highlights: ["Museum-spec Art Lighting", "Double-height Atrium", "Gourmet Chef Kitchen", "Sub-zero Wine Cabinetry"],
    specs: {
      facing: "North-East (Morning Light Courtyard)",
      floorLevel: "G + 2 Sculptural Gallery Villa",
      carParking: "4 Covered Garage Bays",
      possession: "Immediate (Ready Demo Estate)",
      ceilingHeight: "4.0m Clean Gallery White Volumes",
    },
  },
];
