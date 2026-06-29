import { useState, useRef, lazy, Suspense } from "react";
import Navbar from "./components/NavBar";
import Hero from "./components/Hero";

// KOMPONEN UNTUK TAMPILAN AWAL (KOTAK MERAH LCP) TETAP DI-IMPORT SECARA STATIS
// Agar langsung muncul instant tanpa delay

// LAZY LOADING UNTUK KOMPONEN BAWAH DAN HALAMAN LAIN (CODE SPLITTING)
const HeritageAndStandards = lazy(() => import("./components/HeritageAndStandards"));
const Catalogue = lazy(() => import("./components/Catalogue"));
const FooterAndContact = lazy(() => import("./components/FooterAndContact"));
const FullCataloguePage = lazy(() => import("./components/FullCataloguePage"));

// Komponen penampung sementara saat loading (Loading Placeholder Ringan)
const ComponentLoader = () => (
  <div className="w-full py-12 flex items-center justify-center text-emerald-premium font-mono text-xs tracking-widest uppercase animate-pulse">
    Loading Botanical Component...
  </div>
);

export default function App() {
  const [currentPage, setCurrentPage] = useState<"home" | "catalog">("home");
  const [selectedPlant, setSelectedPlant] = useState<string>("general");
  const [inquiryMessage, setInquiryMessage] = useState("");

  const contactSectionRef = useRef<any>(null); // Diubah ke any sementara untuk kompatibilitas lazy ref

  const handleCatalogueQuoteTrigger = (plantId: string, plantName: string) => {
    setSelectedPlant(plantId);
    setInquiryMessage(
      `Hello CBDS Botanica, we are highly interested in importing a premium wholesale batch of your "${plantName}". Please provide pricing structure, estimated lead time for our region, and phytosanitary processing protocols.`
    );
    
    setCurrentPage("home");

    setTimeout(() => {
      if (contactSectionRef.current) {
        contactSectionRef.current.scrollIntoView({ behavior: "smooth" });
      }
    }, 150);
  };

  return (
    <div id="app_root" className="min-h-screen bg-beige-light font-sans text-stone-800 antialiased selection:bg-emerald-premium/20 selection:text-emerald-premium">
      
      {/* Bungkus seluruh komponen dinamis dengan Suspense */}
      <Suspense fallback={<ComponentLoader />}>
        {currentPage === "home" ? (
          <>
            <Navbar />
            <Hero /> {/* Di-render instan tanpa interupsi */}
            
            <HeritageAndStandards />

            <section id="catalogue_section" className="relative pb-20 bg-beige-light">
              <Catalogue onQuoteSelect={handleCatalogueQuoteTrigger} /> 
              
              <div className="text-center mt-12 relative z-10">
                <button
                  onClick={() => {
                    setCurrentPage("catalog");
                    window.scrollTo({ top: 0, behavior: "smooth" });
                  }}
                  className="bg-[#c5a059] hover:bg-[#1e4d3b] text-white font-sans text-xs font-bold uppercase tracking-widest px-10 py-4 rounded shadow-xl transition-all duration-300 transform hover:-translate-y-0.5"
                >
                  Open Full Catalog (More Plants) →
                </button>
              </div>
            </section>

            <FooterAndContact 
              ref={contactSectionRef}
              selectedPlant={selectedPlant}
              setSelectedPlant={setSelectedPlant}
              inquiryMessage={inquiryMessage}
              setInquiryMessage={setInquiryMessage}
            />
          </>
        ) : (
          <FullCataloguePage 
            onBackToHome={() => {
              setCurrentPage("home");
              window.scrollTo({ top: 0, behavior: "smooth" });
            }} 
            onRequestQuote={handleCatalogueQuoteTrigger}
          />
        )}
      </Suspense>

    </div>
  );
}
