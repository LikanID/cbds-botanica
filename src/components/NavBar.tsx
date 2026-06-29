import { useState, useEffect } from "react";
import { Leaf, Menu, X } from "lucide-react";

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav 
      id="navbar_container" 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled 
          ? "bg-emerald-premium/95 backdrop-blur-md py-4 shadow-xl border-b border-emerald-premium-light" 
          : "bg-transparent py-6"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <div className="bg-gold-warm text-emerald-premium-dark p-2 rounded-lg flex items-center justify-center shadow-lg">
            <Leaf id="logo_leaf_icon" className="w-6 h-6" />
          </div>
          <div>
            <span id="nav_brand_title" className="font-serif text-2xl font-bold tracking-tight text-white block">
              CBDS <span className="text-gold-warm italic font-normal">Botanica</span>
            </span>
            <span className="text-[9px] uppercase tracking-widest text-[#BEE3D6] block">Pure Tropical Export Co.</span>
          </div>
        </div>

        {/* Desktop Nav Items */}
        <div className="hidden md:flex items-center space-x-8 text-sm font-medium">
          <a href="#hero_section" className="text-[#DAECE6] hover:text-gold-warm transition-colors duration-200">Home</a>
          <a href="#about_section" className="text-[#DAECE6] hover:text-gold-warm transition-colors duration-200">Our Heritage</a>
          <a href="#standards_section" className="text-[#DAECE6] hover:text-gold-warm transition-colors duration-200">Quarantine & Quality</a>
          <a href="#catalogue_section" className="text-[#DAECE6] hover:text-gold-warm transition-colors duration-200">Featured Catalogue</a>
          <a href="#contact_section" className="text-[#DAECE6] hover:text-gold-warm transition-colors duration-200">Contact Export Desk</a>
        </div>

        {/* Desktop Action Key */}
        <div className="hidden md:flex items-center space-x-4">
          <a 
            href="#contact_section" 
            className="bg-gold-warm hover:bg-gold-warm-light text-emerald-premium-dark font-semibold text-xs px-5 py-2.5 rounded shadow-lg transition-transform hover:-translate-y-0.5 duration-200 uppercase tracking-wider"
          >
            Request Customs Consultation
          </a>
        </div>

        {/* Mobile Menu Icon */}
        <button 
          id="mobile_menu_trigger"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)} 
          className="md:hidden text-white hover:text-gold-warm p-1 transition-colors duration-200 focus:outline-none"
          aria-label="Toggle navigation menu"
        >
          {mobileMenuOpen ? <X className="w-7 h-7" /> : <Menu className="w-7 h-7" />}
        </button>
      </div>

      {/* Mobile Navigation Drawer Overlay */}
      {mobileMenuOpen && (
        <div id="mobile_drawer" className="absolute top-full left-0 right-0 bg-emerald-premium border-b border-emerald-premium-light shadow-2xl py-6 px-6 flex flex-col space-y-4 md:hidden animate-in fade-in slide-in-from-top-5 duration-200">
          <a href="#hero_section" onClick={() => setMobileMenuOpen(false)} className="text-white hover:text-gold-warm text-base font-semibold border-b border-white/5 pb-2">Home</a>
          <a href="#about_section" onClick={() => setMobileMenuOpen(false)} className="text-white hover:text-gold-warm text-base font-semibold border-b border-white/5 pb-2">Our Heritage</a>
          <a href="#standards_section" onClick={() => setMobileMenuOpen(false)} className="text-white hover:text-gold-warm text-base font-semibold border-b border-white/5 pb-2">Quarantine & Quality</a>
          <a href="#catalogue_section" onClick={() => setMobileMenuOpen(false)} className="text-white hover:text-gold-warm text-base font-semibold border-b border-white/5 pb-2">Featured Catalogue</a>
          <a href="#contact_section" onClick={() => setMobileMenuOpen(false)} className="text-white hover:text-gold-warm text-base font-semibold border-b border-white/5 pb-2">Contact Export Desk</a>
          <a href="#contact_section" onClick={() => setMobileMenuOpen(false)} className="bg-gold-warm text-emerald-premium-dark text-center font-bold py-3 rounded mt-2 shadow">Request Customs Consultation</a>
        </div>
      )}
    </nav>
  );
}