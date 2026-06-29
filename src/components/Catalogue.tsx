import { useState } from "react";
import { ArrowRight, BadgeAlert, ChevronDown, Leaf } from "lucide-react";

export interface Plant {
  id: string;
  name: string;
  scientificName: string;
  category: "aroids" | "ferns" | "exotics";
  categoryLabel: string;
  origin: string;
  humidityNeed: string;
  transitCapacity: string;
  description: string;
  image: string;
  badges: string[];
}

// OPTIMASI DATA GAMBAR: Membatasi lebar gambar eksternal lewat URL CDN (&width=600 atau resize)
export const PREMIUM_CATALOGUE: Plant[] = [
  {
    id: "monstera-albo",
    name: "Monstera Albo Variegata",
    scientificName: "Monstera deliciosa 'Albo Borsigiana'",
    category: "exotics",
    categoryLabel: "Exotic Variegates",
    origin: "Bogor Conservatory, Java",
    humidityNeed: "70% - 85%",
    transitCapacity: "Up to 14 Days Safe Transit",
    description: "Exceptional high-contrast white sectors with robust root systems established inside sanitized, pest-free sterile coconut husk.",
    image: "/monstera-albo.webp", // Menggunakan WebP lokal hasil optimasi Anda sebelumnya
    badges: ["Class A Specimen", "Phytosanitary Pre-Approved", "Root-Washed Ready"]
  },
  {
    id: "platycerium-ridleyi",
    name: "Platycerium Ridleyi 'Crown'",
    scientificName: "Platycerium ridleyi",
    category: "ferns",
    categoryLabel: "Specialty Ferns",
    origin: "Bogor Conservatory, Java",
    humidityNeed: "65% - 80%",
    transitCapacity: "Up to 10 Days Safe Transit",
    description: "Spectacular vertical fertile fronds forming a perfect organic crown. High immunity strains acclimated for seasonal transitions.",
    image: "https://www.soiled.in/cdn/shop/files/Platycerium_Ridleyi_on_white_background.png?v=1769836560&width=600", // Diperkecil dari 832 ke 600
    badges: ["CITES Certified", "Spores Acclimated", "Insulated Wood Boxed"]
  },
  {
    id: "alocasia-jacklyn",
    name: "Alocasia Jacklyn 'Sulawesi'",
    scientificName: "Alocasia nycteris",
    category: "aroids",
    categoryLabel: "Aroids (Araceae)",
    origin: "Bogor Conservatory, Java",
    humidityNeed: "75% - 90%",
    transitCapacity: "Up to 12 Days Safe Transit",
    description: "Striking emerald spade leaves heavily defined by dark, fibrous, velvety ribbed veins. Iconic endemic Indonesian masterpiece.",
    image: "https://plantshub.in/wp-content/uploads/2024/02/bf669932-a537-467e-bf55-75062c1ed3e2-1.webp",
    badges: ["High Demand Specimen", "Europe Approved", "Foliar Sanity Proof"]
  },
  {
    id: "anthurium-dark-mama",
    name: "Anthurium Crystallinum 'Dark Velvet'",
    scientificName: "Anthurium crystallinum x magnificum",
    category: "aroids",
    categoryLabel: "Aroids (Araceae)",
    origin: "Bogor Conservatory, Java",
    humidityNeed: "70% - 85%",
    transitCapacity: "Up to 15 Days Safe Transit",
    description: "Rich, deep charcoal-green velvet shield foliage with magnificent shimmering metallic-silver vein architectures.",
    image: "https://www.soiled.in/cdn/shop/files/Anthurium_Crystallinum_Dark.png?v=1770355031&width=600", // KUNCI UTAMA: Diperkecil dari 3840 ke 600!
    badges: ["Class A Foliage", "Zero-soil Coir Rooted", "USDA Inspected ready"]
  },
  {
    id: "philodendron-billietiae",
    name: "Philodendron Billietiae Varie",
    scientificName: "Philodendron billietiae 'Variegatum'",
    category: "exotics",
    categoryLabel: "Exotic Variegates",
    origin: "Bogor Conservatory, Java",
    humidityNeed: "65% - 85%",
    transitCapacity: "Up to 16 Days Safe Transit",
    description: "Highly sought-after neon orange petioles featuring breathtaking splashes of splash gold and cream variegation.",
    image: "https://casa-botanica.com/cdn/shop/files/Philodendron_Billietiae_Variegata_2.png?v=1776763855&width=600", // KUNCI UTAMA: Diperkecil dari 1646 ke 600!
    badges: ["Ultra Premium Tier", "Premium Clone Parent", "Multi-Point Sanitized"]
  },
  {
    id: "schismatoglottis-silver",
    name: "Schismatoglottis Calyptrata 'Silver'",
    scientificName: "Schismatoglottis calyptrata f. 'Silver'",
    category: "exotics",
    categoryLabel: "Exotic Variegates",
    origin: "Bogor Conservatory, Java",
    humidityNeed: "70% - 90%",
    transitCapacity: "Up to 14 Days Safe Transit",
    description: "Splendid metallic-silver splash patterns across vibrant spade-shape foliage. Exceptionally robust cell structure, perfect for air transport.",
    image: "https://i.pinimg.com/736x/6f/60/63/6f60632a335b424943e020e1599e2eb9.jpg",
    badges: ["Resilient Cell Tissue", "EU Import Passed", "High Volume Batch"]
  }
];

interface CatalogueProps {
  onQuoteSelect: (id: string, name: string) => void;
}

export default function Catalogue({ onQuoteSelect }: CatalogueProps) {
  const [activeTab, setActiveTab] = useState<"all" | "aroids" | "ferns" | "exotics">("all");

  const filteredPlants = PREMIUM_CATALOGUE.filter(plant => {
    if (activeTab === "all") return true;
    return plant.category === activeTab;
  });

  return (
    <section id="catalogue_section" className="py-24 bg-beige-light border-y border-emerald-premium/10">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-16">
          <div>
            <p className="text-xs uppercase tracking-[0.2em] font-sans text-gold-warm font-extrabold flex items-center gap-2 mb-2">
              <Leaf className="w-4 h-4" /> EXPORT GRADE • BATCH Q1 2026
            </p>
            <h2 className="text-4xl md:text-5xl font-serif font-light italic text-emerald-premium leading-tight">Featured Collections</h2>
            <p className="text-stone-800 text-xs uppercase tracking-widest font-sans mt-3 max-w-xl">Curating premium botanical masterworks pre-verified for strict customs clearance.</p>
          </div>

          <div className="flex flex-wrap gap-2 mt-8 lg:mt-0 font-mono text-xs">
            {[
              { id: "all", label: "All Botanicals" },
              { id: "aroids", label: "Aroids" },
              { id: "ferns", label: "Ferns" },
              { id: "exotics", label: "Exotics" }
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`px-5 py-2.5 rounded transition-all duration-300 uppercase tracking-wider text-[11px] font-semibold ${
                  activeTab === tab.id 
                    ? "bg-emerald-premium text-white font-bold shadow-md border border-emerald-premium-light/20" 
                    : "bg-white hover:bg-stone-50 text-[#1e4d3b]/70 border border-[#1e4d3b]/10"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">
          {filteredPlants.map((plant, index) => {
            const isDarkAccent = index === 1;
            return (
              <div key={plant.id} className="group relative flex flex-col transition-all duration-300 hover:-translate-y-1">
                <div className={`w-full h-[320px] rounded-t-[120px] mb-5 flex items-center justify-center overflow-hidden border relative shadow-sm transition-all duration-500 hover:shadow-lg ${
                  isDarkAccent ? "bg-emerald-premium border-emerald-premium-dark/30" : "bg-[#1e4d3b]/5 border-[#1e4d3b]/10"
                }`}>
                  {/* OPTIMASI TAG IMG: Explicit dimensions & lazy loading */}
                  <img 
                    src={plant.image} 
                    alt={plant.name} 
                    width="400"
                    height="320"
                    loading="lazy"
                    className="absolute inset-0 w-full h-full object-cover transition-transform duration-750 group-hover:scale-105 opacity-[0.82] group-hover:opacity-100" 
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-60" />
                  <div className="absolute bottom-4 left-6 text-[10px] uppercase font-mono tracking-widest text-white/95 font-medium bg-black/40 backdrop-blur-xs px-2.5 py-1 rounded">
                    {plant.categoryLabel}
                  </div>
                </div>

                <div className="flex justify-between items-end border-b border-[#c5a059] pb-2 mb-3">
                  <div>
                    <p className="text-[10px] uppercase font-sans tracking-widest text-[#c5a059] font-bold">{plant.origin} • Acclimated</p>
                    <h3 className="text-2xl font-serif italic text-emerald-premium font-extrabold mt-0.5 group-hover:text-gold-warm transition-colors">{plant.name}</h3>
                    <p className="text-xs font-mono opacity-90 mt-0.5 italic">{plant.scientificName}</p>
                  </div>
                </div>

                <p className="text-xs text-stone-800 tracking-tight leading-relaxed mb-4 flex-grow">{plant.description}</p>

                <div className="grid grid-cols-2 gap-4 text-[10px] font-sans uppercase tracking-widest border border-gold-warm/20 bg-stone-50 border-r-4 border-r-gold-warm py-2.5 px-3 rounded mb-4">
                  <div>
                    <span className="block text-[8px] opacity-50 font-bold mb-0.5">Humidity Ratio</span>
                    <span className="font-semibold text-emerald-premium">{plant.humidityNeed}</span>
                  </div>
                  <div>
                    <span className="block text-[8px] opacity-50 font-bold mb-0.5">Friction-Free Transit</span>
                    <span className="font-semibold text-[#c5a059]">{plant.transitCapacity}</span>
                  </div>
                </div>

                {/* PERBAIKAN 1: Menambahkan aria-label spesifik pada tombol perulangan produk */}
                <button
                  onClick={() => onQuoteSelect(plant.id, plant.name)}
                  aria-label={`Request wholesale quote for ${plant.name}`}
                  className="w-full inline-flex items-center justify-center gap-3 bg-emerald-premium hover:bg-gold-warm hover:text-emerald-premium text-[#f9f7f2] font-sans text-[11px] font-bold uppercase tracking-widest py-3.5 rounded transition-all duration-300 border border-emerald-premium-light/10"
                >
                  <span>Request Wholesale Quote</span>
                  <ArrowRight className="w-3.5 h-3.5 text-gold-warm" />
                </button>
              </div>
            );
          })}
        </div>

        <div className="mt-16 bg-emerald-premium text-white border border-[#c5a059]/20 p-6 md:p-8 rounded-xl flex flex-col md:flex-row items-center justify-between gap-6 shadow-xl relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-[#c5a059]/10 rounded-full blur-2xl pointer-events-none" />
          <div className="flex items-center space-x-4">
            <div className="bg-[#c5a059] text-emerald-premium p-3 rounded-full shrink-0"><BadgeAlert className="w-5 h-5" /></div>
            <div>
              <p className="font-semibold text-sm">Wholesale Quantities Requirements Mandate</p>
              <p className="text-xs text-[#DAECE6] mt-1">Minimum Order Quantity (MOQ) stands at <strong className="text-gold-warm">50 units total</strong> per consolidated shipment. Small-scale trial batches are custom routed via our live clearance desk.</p>
            </div>
          </div>
          {/* PERBAIKAN 2: Menambahkan aria-label yang jelas pada tautan jangkar bawah */}
          <a 
            href="#contact_section" 
            aria-label="Read Importer Mandates and Requirements Documentation"
            className="text-[#f9f7f2] hover:text-[#c5a059] font-sans font-bold text-xs uppercase tracking-widest inline-flex items-center gap-1 shrink-0 border border-gold-warm/30 px-4 py-2.5 rounded transition-colors bg-white/5"
          >
            Read Importer Mandates <ChevronDown className="w-4 h-4 ml-1" />
          </a>
        </div>
      </div>
    </section>
  );
}
