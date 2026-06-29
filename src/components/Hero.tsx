import { ArrowRight, Globe, ShieldCheck, Sparkles } from "lucide-react";

export default function Hero() {
  return (
    <section 
      id="hero_section" 
      className="relative min-h-[500px] sm:min-h-[92vh] flex items-center justify-center bg-emerald-premium-dark overflow-hidden pt-28 pb-16"
    >
      {/* BACKGROUND IMAGE OPTIMIZATION */}
      <div className="absolute inset-0 z-0">
        <img 
          src="/cibodas.webp" /* Menggunakan format WebP hasil kompresi */
          alt="Lush tropical volcanic nursery greenhouse" 
          width="1200" /* Menentukan dimensi eksplisit */
          height="800"
          fetchPriority="high" /* Memberi tahu browser untuk memprioritaskan gambar utama ini (LCP Boost) */
          loading="eager" /* Memuat segera karena ini adalah hero image */
          className="w-full h-full object-cover opacity-20"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-emerald-premium-dark via-emerald-premium-dark/85 to-transparent z-10" />
        <div className="absolute inset-0 bg-gradient-to-r from-emerald-premium-dark via-transparent to-emerald-premium-dark/40 z-10" />
      </div>

      <div className="relative z-20 max-w-7xl mx-auto px-6 w-full text-center lg:text-left grid lg:grid-cols-12 gap-12 items-center">
        <div className="lg:col-span-7 flex flex-col items-center lg:items-start text-white space-y-6">
          <div className="inline-flex items-center space-x-2 bg-emerald-premium/80 border border-emerald-premium-light/60 px-4 py-1.5 rounded-full shadow-inner">
            <Sparkles className="w-4 h-4 text-gold-warm" />
            <span className="text-xs uppercase font-semibold text-white tracking-widest">Premium Botanical Importer Pipeline</span>
          </div>
          
          <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight tracking-tight max-w-2xl text-shadow">
            Connecting Indonesian <span className="text-gold-warm italic font-normal text-glow">Tropical Luxury</span> to Global Landscapes
          </h1>
          
          <p className="text-medium sm:text-lg text-emerald-premium-light/30 max-w-xl leading-relaxed text-stone-200">
            CBDS Botanica resides in Java's mineral-dense volcanic soils, cultivating Class-A acclimated exotic Anthuriums, Aroids, and endemic Platyceriums certified for worry-free transit into major ports of Asia & Europe.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
            <a 
              href="#catalogue_section" 
              className="bg-gold-warm hover:bg-gold-warm-light text-emerald-premium-dark font-bold text-sm px-8 py-3.5 rounded shadow-xl hover:shadow-gold-warm/10 transition-transform hover:-translate-y-1 duration-200 flex items-center justify-center space-x-2 group"
            >
              <span>Browse Rare Collection</span>
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1 duration-200" />
            </a>
            <a href="#contact_section" className="bg-transparent border border-emerald-premium-light/80 hover:bg-white/5 text-white font-medium text-sm px-8 py-3.5 rounded transition-colors duration-200 flex items-center justify-center space-x-2">
              <span>Consult Custom Clearance</span>
            </a>
          </div>

          <div className="flex flex-wrap gap-x-8 gap-y-4 pt-6 border-t border-emerald-premium-light/30 w-full justify-center lg:justify-start">
            <div className="flex items-center space-x-2">
              <Globe className="w-5 h-5 text-gold-warm" />
              <span className="text-xs font-semibold uppercase tracking-wider text-[#A2D3C4]">Tokyo, Amsterdam Hubs</span>
            </div>
            <div className="flex items-center space-x-2">
              <ShieldCheck className="w-5 h-5 text-gold-warm" />
              <span className="text-xs font-semibold uppercase tracking-wider text-[#A2D3C4]">100% Phyto-Sanitized</span>
            </div>
          </div>
        </div>

        {/* DESKTOP ONLY CARD - OPTIMIZED */}
        <div className="lg:col-span-5 hidden lg:block relative">
          <div className="absolute -inset-1 bg-gradient-to-tr from-emerald-premium-light to-gold-warm rounded-2xl blur-lg opacity-40 animate-pulse" />
          <div className="relative bg-emerald-premium border border-emerald-premium-light p-6 rounded-2xl shadow-2xl transition-all duration-300 hover:scale-[1.02]">
            <div className="relative h-64 w-full overflow-hidden rounded-lg mb-4">
              <img 
                src="/monstera-albo.webp" /* Menggunakan format WebP hasil kompresi */
                alt="Monstera Albo Variegata specimen" 
                width="500" /* Membatasi dimensi rendering agar memori HP/Laptop hemat */
                height="350"
                loading="lazy" /* Tidak perlu buru-buru dimuat di mobile karena di-hide */
                className="h-full w-full object-cover" 
              />
              <div className="absolute top-3 left-3 bg-emerald-premium-dark/95 border border-gold-warm/40 font-mono text-[9px] text-[#E0C070] px-2 py-1 rounded">OFFICIAL STOCK PHOTO</div>
            </div>
            <div className="flex justify-between items-start mb-2">
              <div>
                <h3 className="font-serif text-lg font-bold text-white">Monstera Deliciosa Variegata</h3>
                <p className="text-xs font-mono text-[#A2D3C4] italic">Monstera Albo Borsigiana</p>
              </div>
              <span className="bg-gold-warm/15 hover:bg-gold-warm/20 text-gold-warm text-[10px] font-semibold px-2 py-1 rounded border border-gold-warm/30 uppercase">Class A Premium</span>
            </div>
            <p className="text-xs text-[#CCE3DC] leading-relaxed mb-4">This exact botanical strain has complete cold-chain transit resilience verified for strict European Customs standards.</p>
            <div className="flex items-center justify-between text-xs bg-emerald-premium-dark/50 p-3 rounded border border-emerald-premium-light/40">
              <div>
                <span className="block text-[9px] uppercase tracking-wider text-emerald-premium-light/100">NURSERY ACCLIMATION</span>
                <span className="font-mono text-white text-[11px]">8 Weeks Volcanic Grounded</span>
              </div>
              <div className="text-right">
                <span className="block text-[9px] uppercase tracking-wider text-emerald-premium-light">FREIGHT READY</span>
                <span className="font-mono text-gold-warm text-[11px]">COIR MEDIUM / BARE ROOT</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
