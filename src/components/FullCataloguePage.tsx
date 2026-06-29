import React, { useState, useMemo } from "react";
import { 
  ArrowLeft, 
  Search, 
  SlidersHorizontal, 
  MessageSquare, 
  Tag, 
  ShieldCheck, 
  Globe2, 
  Leaf,
  Sparkles,
  ExternalLink,
  ChevronRight,
  Info
} from "lucide-react";

export interface CatalogItem {
  id: string;
  name: string;
  scientificName: string;
  category: "Variegata" | "Monstera" | "Philodendron" | "Rare Items";
  categoryLabel: string;
  price: string;
  origin: string;
  transitCapacity: string;
  image: string;
  description: string;
  badges: string[];
}

const CATALOGUE_ITEMS: CatalogItem[] = [
  {
    id: "albo-borsigiana",
    name: "Monstera Albo Variegata",
    scientificName: "Monstera deliciosa 'Albo Borsigiana'",
    category: "Monstera",
    categoryLabel: "Monstera Series",
    price: "$150 - $250 / Air Freight",
    origin: "Bogor Volcanic Conservatory",
    transitCapacity: "14 Days Safe Transit Certified",
    image: "/monstera-albo.jpg",
    description: "Exceptional high-contrast white sectoral variegation. Each leaf features a pristine lineage acclimated inside sterile volcanic coir medium under West Java mist panels.",
    badges: ["Class-A Specimen", "Phytosanitary Approved", "Zero Soil Package"]
  },
  {
    id: "anthurium-warocqueanum",
    name: "Queen Anthurium 'Super Dark'",
    scientificName: "Anthurium warocqueanum",
    category: "Rare Items",
    categoryLabel: "Rare Masterpieces",
    price: "$2000 - $3500 / Air Freight",
    origin: "Sukabumi Highlands Ridge",
    transitCapacity: "12 Days Safe Transit Certified",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS5Xxkn3ZEDkF2G7k4-vn97Q_QXUxPX6AirwboEoOpdppm9VBzgJB1mr2Q&s=10",
    description: "Splendid dark-green velvety foliage with shimmering metallic-silver skeletal structures. Exceptionally robust cell lineage constructed to survive air-freight pressure spikes.",
    badges: ["Ultra-Rare Clone", "CITES pre-screened", "High Humidity Specimen"]
  },
  {
    id: "philodendron-joepii",
    name: "Philodendron Joepii Premium",
    scientificName: "Philodendron joepii",
    category: "Philodendron",
    categoryLabel: "Philodendron Series",
    price: "$1200 - $2500 / Air Freight",
    origin: "West Java Nursery",
    transitCapacity: "16 Days Safe Transit Certified",
    image: "https://i0.wp.com/theregularplantco.com/wp-content/uploads/2025/02/Joepii1.png?w=1080&ssl=1",
    description: "Distinctive insect-mimic leaves with unique flared lower lobes. Extremely resilient stem tissue wash-rooted and prepared for safe European container customs.",
    badges: ["Signature Foliage", "Europe Pre-Cleared", "Vigorous Roots"]
  },
  {
    id: "monstera-mint",
    name: "Monstera Deliciosa 'Mint'",
    scientificName: "Monstera deliciosa type 'Mint'",
    category: "Monstera",
    categoryLabel: "Monstera Series",
    price: "$150 - $250 / Air Freight",
    origin: "Bogor Volcanic Conservatory",
    transitCapacity: "14 Days Safe Transit Certified",
    image: "https://greenboog.com/wp-content/uploads/2025/01/full-mint.jpeg",
    description: "Stunning speckled mint coloring uniformly distributed across mature sliced lobes. Multi-point laboratory propagation assures zero chlorophyll collapse.",
    badges: ["Collector Grade", "Sterile Coir Packed", "High Immunity Clone"]
  },
  {
    id: "scindapsus-jade-satin",
    name: "Scindapsus Jade Satin Varie",
    scientificName: "Scindapsus pictus 'Jade Satin'",
    category: "Variegata",
    categoryLabel: "Variegata Premium",
    price: "$150 - $250 / Air Freight",
    origin: "Mount Salak Ridge Nursery",
    transitCapacity: "15 Days Safe Transit Certified",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQG2nUsog5tjU2Hrcuuy9Ji7PByeMTLURUyF213Mi_xyXTbEB-BS2lq0HI&s=10",
    description: "Heavy, thick succulent leaves with radiant yellow splash markings. Highly stable genome adapted to survive fluctuating cold-chain air cargo container temps.",
    badges: ["Durable Transport", "Root-Washed Ready", "USDA Compliant"]
  },
  {
    id: "alocasia-jacklyn",
    name: "Alocasia Jacklyn Sulawesi",
    scientificName: "Alocasia nycteris",
    category: "Rare Items",
    categoryLabel: "Rare Masterpieces",
    price: "$2000 - $3500 / Air Freight",
    origin: "Sulawesi Foothills Outpost",
    transitCapacity: "11 Days Safe Transit Certified",
    image: "https://plantshub.in/wp-content/uploads/2024/02/bf669932-a537-467e-bf55-75062c1ed3e2-1.webp",
    description: "Magnificent endemic Indonesian masterpiece featuring deep textured ribbed dark veins. Hardened off over 12 weeks to guarantee structural cell walls.",
    badges: ["Endemic Indonesian", "Highly Coveted", "Double-walled boxed"]
  },
  {
    id: "philodendron-spiritus-sancti",
    name: "Philodendron Spiritus Sancti",
    scientificName: "Philodendron spiritus-sancti",
    category: "Philodendron",
    categoryLabel: "Philodendron Series",
    price: "$1200 - $2500 / Air Freight",
    origin: "Sukabumi Nursery Reserve",
    transitCapacity: "18 Days Safe Transit Certified",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRxVTa5fE_VXwYXRjdWQDjVdHZ1DfProbygfdaC74Y-qg&s=10",
    description: "The crown jewel of long-blade tropical aroids. Premium lab-cultivated specimens acclimated to thrive in a broader humidity variance prior to export departure.",
    badges: ["Crown Jewel", "Micro-propagation", "Custom Quarantine Pass"]
  },
  {
    id: "platycerium-ridleyi",
    name: "Platycerium Ridleyi 'Selected'",
    scientificName: "Platycerium ridleyi",
    category: "Rare Items",
    categoryLabel: "Rare Masterpieces",
    price: "$1500 - $2500 / Air Freight",
    origin: "Kalimantan Forestry Outpost",
    transitCapacity: "10 Days Safe Transit Certified",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcREQF0lMLNiQcyP_wQiv3IuzKWTg8w3IY6SouzTbvH65B80G3V4VN3fImPt&s=10",
    description: "Glorious symmetrical shield fronds representing Java's native crown fern. Spores acclimated over 8 months inside clean, pest-free environments.",
    badges: ["CITES Certified", "Clean Moss Mounted", "Air-Cargo Insulated"]
  },
  {
    id: "philodendron-billietiae-var",
    name: "Philodendron Billietiae Varie",
    scientificName: "Philodendron billietiae 'Variegatum'",
    category: "Variegata",
    categoryLabel: "Variegata Premium",
    price: "$150 - $250 / Air Freight",
    origin: "Mount Gede High Conservatory",
    transitCapacity: "16 Days Safe Transit Certified",
    image: "https://orchids-shop.com/cdn/shop/products/sized_img_0573_1024x.jpg?v=1681892567",
    description: "Striking orange petioles paired with premium cream variegation. Each export candidate undergoes thorough leaf foliar sanitization cycles.",
    badges: ["Ultra Variegation", "Fungicide Coated", "Top-Grade Specimen"]
  },
  {
    id: "anthurium-crystallinum-dark",
    name: "Anthurium Crystallinum 'Velvet Black'",
    scientificName: "Anthurium crystallinum x magnificum",
    category: "Rare Items",
    categoryLabel: "Rare Masterpieces",
    price: "$1500 - $2500 / Air Freight",
    origin: "Sukabumi Reserve Complex",
    transitCapacity: "15 Days Safe Transit Certified",
    image: "https://www.soiled.in/cdn/shop/files/Anthurium_Crystallinum_Dark.png?v=1770355031&width=3840",
    description: "Lustrous charcoal-black velvet foliage accented by highly defined silver metallic line networks. Selected for thick leaves resisting transient dehydration.",
    badges: ["Velvet Foliage", "Pre-Quarantine Grade", "Robust Tissue"]
  },
  {
    id: "philodendron-melanochrysum",
    name: "Philodendron Melanochrysum",
    scientificName: "Philodendron melanochrysum",
    category: "Philodendron",
    categoryLabel: "Philodendron Series",
    price: "$1200 - $2500 / Air Freight",
    origin: "Bogor Volcanic Conservatory",
    transitCapacity: "14 Days Safe Transit Certified",
    image: "https://images.plnts.com/optimize/w:3840/plain/https://plnts-api.ams3.digitaloceanspaces.com/main/Melano_14_f2f824ce96.jpg",
    description: "Majestic pendant-growing leaves featuring luxurious velvet gold veins. Well-developed aerial roots wrapped neatly in laboratory coconut husk packs.",
    badges: ["Gold Veining", "Air Circulation Ready", "EU Custom Compliant"]
  },
  {
    id: "syngonium-albo-reg",
    name: "Syngonium Podophyllum 'Albo'",
    scientificName: "Syngonium podophyllum 'Albo Variegatum'",
    category: "Variegata",
    categoryLabel: "Variegata Premium",
    price: "$150 - $250 / Air Freight",
    origin: "Lembang Low-Temp Greenhouse",
    transitCapacity: "14 Days Safe Transit Certified",
    image: "https://thursd.com/storage/media/39940/Syngonium-Podophyllum-Albo-Variegatum-houseplant---on-Thursd.jpg",
    description: "Splendid arrowhead foliage dappled with intense snow-white sectoral blocks. Highly resilient plant, excellent starting choice for bulk international buyers.",
    badges: ["Fast Growth Strain", "Certified Clean Stock", "Mo Order Pack"]
  }
];

interface CatalogPageProps {
  onBackToHome: () => void;
  onRequestQuote: (plantId: string, plantName: string) => void;
}

export default function CatalogPage({ onBackToHome, onRequestQuote }: CatalogPageProps) {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<"All" | "Variegata" | "Monstera" | "Philodendron" | "Rare Items">("All");
  const [sortBy, setSortBy] = useState<"name" | "category">("name");

  // Filtering & Sorting Logic
  const processedItems = useMemo(() => {
    let result = [...CATALOGUE_ITEMS];

    // Search filter
    if (searchTerm.trim() !== "") {
      const query = searchTerm.toLowerCase();
      result = result.filter(item => 
        item.name.toLowerCase().includes(query) || 
        item.scientificName.toLowerCase().includes(query) ||
        item.description.toLowerCase().includes(query)
      );
    }

    // Category filter
    if (selectedCategory !== "All") {
      result = result.filter(item => item.category === selectedCategory);
    }

    // Sorting
    result.sort((a, b) => {
      if (sortBy === "name") {
        return a.name.localeCompare(b.name);
      } else {
        return a.category.localeCompare(b.category);
      }
    });

    return result;
  }, [searchTerm, selectedCategory, sortBy]);

  return (
    <div className="bg-beige-light min-h-screen text-stone-800 font-sans selection:bg-emerald-premium/20 selection:text-emerald-premium relative">
      
      {/* Top Editorial Line Decor */}
      <div className="h-2 bg-emerald-premium w-full" />

      {/* Minimalism Header */}
      <header className="border-b border-emerald-premium/10 py-6 bg-white/85 backdrop-blur sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          
          {/* Back Action */}
          <button 
            onClick={onBackToHome}
            className="group flex items-center gap-2.5 text-xs uppercase tracking-widest text-emerald-premium hover:text-gold-warm font-bold font-mono transition-colors"
          >
            <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-1" />
            <span>Back to Home</span>
          </button>

          {/* Logo brand */}
          <div className="text-center sm:text-right">
            <span className="font-serif italic text-2xl font-bold text-emerald-premium block tracking-tight">
              CBDS <span className="text-gold-warm font-normal">Botanica</span>
            </span>
            <span className="text-[10px] uppercase tracking-[0.3em] font-sans text-stone-500 font-bold block mt-0.5">
              Premium Botanical Exporter
            </span>
          </div>
        </div>
      </header>

      {/* Editorial Title Section */}
      <section className="bg-white border-b border-emerald-premium/15 py-12">
        <div className="max-w-7xl mx-auto px-6 text-center sm:text-left flex flex-col sm:flex-row justify-between items-end gap-6">
          <div>
            <p className="text-xs uppercase tracking-[0.25em] font-sans text-gold-warm font-extrabold flex items-center justify-center sm:justify-start gap-2 mb-2">
              <Leaf className="w-4 h-4" /> OFFICIAL WHOLESALE ARCHIVES
            </p>
            <h1 className="text-4xl sm:text-5xl font-serif font-light italic text-emerald-premium">
              The Botanical Catalogue
            </h1>
            <p className="text-stone-500 text-xs uppercase tracking-widest font-sans mt-3 max-w-xl">
              Strictly selected certified Javanese specimens prepared for seamless global entry quarantine.
            </p>
          </div>
          <div className="w-full sm:w-auto text-center sm:text-right border-t sm:border-t-0 pt-4 sm:pt-0 font-sans text-xs text-stone-500 flex flex-col gap-1 items-center sm:items-end">
            <div className="flex gap-2 items-center text-emerald-premium font-bold">
              <ShieldCheck className="w-4 h-4 text-gold-warm" />
              <span>100% Phytosanitary Warranted</span>
            </div>
            <p>Exporting to Europe & Asia-Pacific</p>
          </div>
        </div>
      </section>

      {/* Filter / Search Control Bar */}
      <section className="max-w-7xl mx-auto px-6 py-10">
        <div className="bg-white border border-emerald-premium/10 p-6 rounded-xl shadow-sm flex flex-col lg:flex-row gap-6 justify-between items-stretch lg:items-center">
          
          {/* Search Input */}
          <div className="relative flex-1 group">
            <Search className="w-4 h-4 absolute left-4 top-1/2 -translate-y-1/2 text-stone-400 group-focus-within:text-gold-warm transition-colors" />
            <input 
              type="text" 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search botanical names, scientific grades..." 
              className="w-full pl-11 pr-4 py-3.5 bg-stone-50 border border-stone-200 focus:border-gold-warm focus:bg-white rounded outline-none text-sm transition-all shadow-inner"
            />
          </div>

          {/* Sliders and Sort controls */}
          <div className="flex flex-col sm:flex-row gap-4 items-stretch sm:items-center">
            
            {/* Sort Dropdown */}
            <div className="flex items-center gap-2 border border-stone-200 bg-stone-50/50 px-3 py-1 rounded">
              <span className="text-[10px] font-sans uppercase tracking-wider text-stone-400 font-bold">Sort By:</span>
              <select 
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as any)}
                className="text-xs font-semibold text-emerald-premium outline-none bg-transparent py-2 px-1 cursor-pointer"
              >
                <option value="name">Specimen Name (A-Z)</option>
                <option value="category">Category Family</option>
              </select>
            </div>

            {/* Quick Stats */}
            <div className="bg-emerald-premium text-white px-4 py-3.5 rounded text-center text-xs font-mono font-semibold tracking-wider flex items-center justify-center gap-2">
              <SlidersHorizontal className="w-4 h-4 text-gold-warm" />
              <span>Specimens Found: {processedItems.length}</span>
            </div>
          </div>

        </div>

        {/* Category Tabs inside catalogue */}
        <div className="flex flex-wrap gap-2 mt-6 justify-center">
          {(["All", "Variegata", "Monstera", "Philodendron", "Rare Items"] as const).map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-5 py-2.5 rounded text-[11px] font-semibold uppercase tracking-widest font-mono transition-all duration-200 border ${
                selectedCategory === cat 
                  ? "bg-emerald-premium text-[#f9f7f2] border-emerald-premium font-bold shadow-md" 
                  : "bg-white hover:bg-stone-50 text-emerald-premium/80 border-[#1e4d3b]/10 hover:border-[#1e4d3b]/35"
              }`}
            >
              {cat === "All" ? "All Specimens" : cat}
            </button>
          ))}
        </div>
      </section>

      {/* Main Grid View */}
      <main className="max-w-7xl mx-auto px-6 pb-24">
        {processedItems.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
            {processedItems.map((item, index) => {
              const isAlternate = index % 3 === 1;

              return (
                <div 
                  key={item.id} 
                  className="group relative flex flex-col bg-white border border-[#1e4d3b]/10 rounded-xl overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
                >
                  
                  {/* Clean Square Rounded Image Frame - Menyesuaikan sudut atas */}
                  <div className="relative aspect-square w-full rounded-t-xl overflow-hidden border-b border-stone-100 bg-[#1e4d3b]/5">
                    <img 
                      src={item.image} 
                      alt={item.name} 
                      className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-all duration-500"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-transparent" />
                    
                    {/* Category Label Overlay */}
                    <div className="absolute top-4 left-4 bg-emerald-premium/90 text-[#f9f7f2] text-[9px] font-bold font-mono uppercase tracking-widest px-2.5 py-0.5 rounded border border-emerald-premium-light/20 shadow">
                        {item.categoryLabel}
                    </div>
                    </div>

                  {/* Product descriptors */}
                  <div className="px-5 py-4 flex-grow flex flex-col justify-between">
                    <div>
                      <div className="border-b border-[#c5a059]/40 pb-2 mb-3">
                        <span className="text-[9px] uppercase tracking-wider text-gold-warm font-sans font-bold">
                          {item.origin}
                        </span>
                        <h3 className="font-serif text-xl font-bold text-emerald-premium leading-snug group-hover:text-gold-warm transition-colors">
                          {item.name}
                        </h3>
                        <p className="text-[11px] font-mono italic opacity-75 mt-0.5">{item.scientificName}</p>
                      </div>

                      <p className="text-xs text-stone-600 leading-relaxed mb-4">
                        {item.description}
                      </p>

                      {/* Micro specs inside catalog */}
                      <div className="grid grid-cols-1 gap-2 text-[10px] font-mono p-3 bg-stone-50 border border-stone-100 rounded mb-4">
                        <div className="flex justify-between">
                          <span className="text-stone-400">Transit Immunity</span>
                          <span className="font-semibold text-emerald-premium">{item.transitCapacity}</span>
                        </div>
                      </div>

                      {/* Small spec badges */}
                      <div className="flex flex-wrap gap-1.5 mb-5">
                        {item.badges.slice(0, 2).map((badge, idx) => (
                          <span 
                            key={idx} 
                            className="bg-emerald-premium/5 text-emerald-premium text-[9px] font-bold px-2 py-0.5 rounded border border-emerald-premium/15 flex items-center"
                          >
                            <Tag className="w-2.5 h-2.5 text-gold-warm mr-1" />
                            {badge}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Pricing & Inquiry Action */}
                    <div className="pt-2 border-t border-stone-100 flex flex-col gap-2">
                      <div className="flex items-center justify-between">
                        <span className="text-[10px] uppercase font-sans tracking-wider text-stone-400 font-bold">Price</span>
                        <span className="text-xs font-serif italic font-bold text-gold-warm">{item.price}</span>
                      </div>

                      <button
                        onClick={() => onRequestQuote?.(item.id, item.name)}
                        className="w-full bg-[#1e4d3b] hover:bg-gold-warm hover:text-[#1e4d3b] text-white text-center font-sans text-[10px] font-extrabold uppercase tracking-widest py-3 rounded transition-all duration-300 flex items-center justify-center gap-1.5 border border-emerald-premium-light/25 shadow-sm"
                      >
                        <MessageSquare className="w-3.5 h-3.5" />
                        <span>Request Wholesale Quote</span>
                      </button>
                    </div>

                  </div>

                </div>
              );
            })}
          </div>
        ) : (
          /* Empty Search Screen */
          <div className="text-center bg-white border border-emerald-premium/10 rounded-2xl py-20 px-6 max-w-xl mx-auto shadow-sm">
            <div className="w-16 h-16 bg-stone-50 text-gold-warm rounded-full flex items-center justify-center mx-auto mb-6 border border-gold-warm/20">
              <Search className="w-6 h-6" />
            </div>
            <h3 className="font-serif italic text-2xl text-emerald-premium">Specimen Not Found</h3>
            <p className="text-xs text-stone-500 mt-2 leading-relaxed max-w-sm mx-auto">
              Sorry, there are no premium plant specimens available that match the search term "{searchTerm}". Please try a different keyword or clear the search filters.
            </p>
            <button
              onClick={() => {
                setSearchTerm("");
                setSelectedCategory("All");
              }}
              className="mt-6 bg-emerald-premium text-white font-sans text-xs font-bold uppercase tracking-widest px-6 py-3 rounded hover:bg-gold-warm hover:text-emerald-premium transition-all duration-300"
            >
              Retry All Filters
            </button>
          </div>
        )}
      </main>

      {/* Trust Advisory footer section */}
      <section className="bg-[#1e4d3b] text-[#f9f7f2]/90 border-t border-gold-warm/20 py-16">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <Globe2 className="w-8 h-8 mx-auto text-gold-warm mb-4" />
          <h4 className="font-serif italic text-3xl font-extrabold mb-1">Our International Trading Covenant</h4>
          <p className="text-xs uppercase tracking-widest font-sans text-gold-warm font-bold">Secure Customs Clearance Guaranteed</p>
          <p className="text-[#f9f7f2]/70 text-xs leading-relaxed max-w-xl mx-auto mt-4">
            We operate fully authorized custom pipelines with official certification for EU standards and Japan MAFF regulations. For specific container sizes, freight schedules, or tissue culture catalogs, please contact our dispatch broker Desk.
          </p>
          <div className="flex justify-center gap-2 mt-8">
            <button 
              onClick={onBackToHome}
              className="bg-[#c5a059] hover:bg-[#f9f7f2] text-[#1e4d3b] px-6 py-3 rounded font-sans text-xs font-bold uppercase tracking-widest transition-colors shadow-lg"
            >
              Back to Home
            </button>
          </div>
        </div>
      </section>

    </div>
  );
}
