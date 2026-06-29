import { Award, Check, Truck } from "lucide-react";

export default function HeritageAndStandards() {
  return (
    <>
      {/* SECTION: OUR HERITAGE */}
      <section id="about_section" className="py-24 bg-beige-light relative">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="grid grid-cols-2 gap-4 relative">
              <div className="absolute -bottom-6 -left-6 w-32 h-32 bg-gold-warm/10 rounded-full blur-2xl z-0" />
              <div className="absolute -top-6 -right-6 w-32 h-32 bg-emerald-premium/5 rounded-full blur-2xl z-0" />
              <div className="space-y-4 z-10">
                <div className="rounded-lg overflow-hidden shadow-lg border border-stone-200">
                  <img src="https://images.unsplash.com/photo-1596547609652-9cf5d8d76921?auto=format&fit=crop&w=500&q=80" alt="Sustainable Indonesian Nursery" className="w-full h-48 object-cover hover:scale-105 transition-transform duration-500" />
                </div>
                <div className="bg-emerald-premium text-white p-6 rounded-lg shadow-xl border border-emerald-premium-light relative overflow-hidden">
                  <div className="absolute -right-4 -bottom-4 opacity-10"><Award className="w-24 h-24 text-gold-warm" /></div>
                  <h4 className="font-serif text-2xl font-bold text-gold-warm mb-1">100%</h4>
                  <p className="text-xs font-bold uppercase tracking-widest text-gold-warm/80 mb-2">Quarantine Guarantee</p>
                  <p className="text-xs text-stone-300 leading-relaxed">Zero-soil tissue culture and pre-sanitized bareroot substrate ready to clear direct EU Phytosanitary barriers.</p>
                </div>
              </div>
              <div className="space-y-4 pt-8 z-10">
                <div className="bg-stone-100 border border-stone-200/80 p-6 rounded-lg text-center shadow-md">
                  <span className="block font-serif text-3xl font-extrabold text-emerald-premium">15+</span>
                  <span className="block text-[10px] uppercase tracking-wider text-stone-500 font-bold mt-1">Export Trade Ports</span>
                  <p className="text-xs text-stone-600 mt-2">Connecting direct Javanese soil to Yokohama, Rotterdam, Seoul, Amsterdam.</p>
                </div>
                <div className="rounded-lg overflow-hidden shadow-lg border border-stone-200">
                  <img src="https://images.unsplash.com/photo-1502082553048-f009c37129b9?auto=format&fit=crop&w=500&q=80" alt="Foliation and packaging greenhouse" className="w-full h-48 object-cover hover:scale-105 transition-transform duration-500" />
                </div>
              </div>
            </div>

            <div className="flex flex-col space-y-6">
              <span className="text-xs uppercase font-extrabold tracking-widest text-[#98772C] flex items-center gap-1.5 font-mono">
                <Award className="w-4 h-4 text-gold-warm" /> OUR LUXURY BOTANICAL COVENANT
              </span>
              <h2 className="font-serif text-3xl md:text-4xl font-bold text-emerald-premium leading-tight">Grown Under the Volcanic Mists of West Java, Inspected for Europe and Asia</h2>
              <p className="text-stone-600 leading-relaxed text-sm md:text-base">CBDS Botanica stands at the absolute vanguard of tropical agronomy. Our state-of-the-art export nursery is located in Bogor, Indonesia—an environment universally renowned for its dense volcanic soil and consistent ambient air moisture.</p>
              <p className="text-stone-600 leading-relaxed text-sm md:text-base">We bridge the historic gap between native small-scale collectors and institutional nursery brokers. By practicing highly rigid micropropagation and laboratory-verified acclimatization, we secure stable cell structure within rare varieties, ensuring that foliage can survive up to 16 days of custom cargo transit without dehydration or leaf drop.</p>
              <div className="space-y-3 pt-2">
                <div className="flex items-start space-x-3">
                  <div className="bg-emerald-premium/10 text-emerald-premium p-1 rounded-full mt-1"><Check className="w-4 h-4" /></div>
                  <div>
                    <h5 className="font-bold text-sm text-emerald-premium">Volcanic Mineral Accretion Farming</h5>
                    <p className="text-xs text-stone-600">Rich structural roots that withstand fluctuating custom cargo temperatures.</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="bg-emerald-premium/10 text-emerald-premium p-1 rounded-full mt-1"><Check className="w-4 h-4" /></div>
                  <div>
                    <h5 className="font-bold text-sm text-emerald-premium">Rigid Pre-Quarantine Inspection</h5>
                    <p className="text-xs text-stone-600">Inspected by native laboratory botanists, pre-cleared for official import clearance.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION: EXPORT STANDARDS */}
      <section id="standards_section" className="py-20 bg-emerald-premium text-white relative">
        <div className="absolute inset-0 z-0 opacity-10">
          <div className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-white to-transparent" />
          <div className="absolute inset-y-0 right-0 w-80 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-gold-warm to-transparent" />
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-6">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-xs uppercase font-mono tracking-widest text-gold-warm font-bold flex items-center justify-center gap-1.5">
              <Truck className="w-4 h-4" /> EXPORT LOGISTICS ASSURANCE
            </span>
            <h2 className="font-serif text-3xl md:text-4xl font-bold mt-3">The CBDS Botanica Gold Standard Pipeline</h2>
            <p className="text-stone-300 text-sm mt-4 leading-relaxed">International botanical customs demand precision. Every shipment goes through our certified 4-layer health security code to secure 100% compliance at customs entry ports.</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="bg-emerald-premium-dark/80 p-6 rounded-xl border border-emerald-premium-light/50">
              <div className="text-gold-warm font-mono font-bold text-sm mb-4">01. ACCLIMATED STOCK</div>
              <h4 className="font-serif text-lg font-bold text-white mb-2">Specimen Selection</h4>
              <p className="text-xs text-[#A2D3C4] leading-relaxed">Specimens are selected for vigorous health and acclimatized inside greenhouse compartments designed to clone dry container air parameters.</p>
            </div>
            <div className="bg-emerald-premium-dark/80 p-6 rounded-xl border border-emerald-premium-light/50">
              <div className="text-gold-warm font-mono font-bold text-sm mb-4">02. ROOT DE-CONTAMINATION</div>
              <h4 className="font-serif text-lg font-bold text-white mb-2">Zero-Soil Sterilization</h4>
              <p className="text-xs text-[#A2D3C4] leading-relaxed">Roots are pressure washed, organic soil is eliminated, and replaced with sterile coconut coir/vermiculite packs with premium fungicidal barriers.</p>
            </div>
            <div className="bg-emerald-premium-dark/80 p-6 rounded-xl border border-emerald-premium-light/50">
              <div className="text-gold-warm font-mono font-bold text-sm mb-4">03. DYNAMIC CRATING</div>
              <h4 className="font-serif text-lg font-bold text-white mb-2">Thermal Wrapping</h4>
              <p className="text-xs text-[#A2D3C4] leading-relaxed">Foliage is gently wrapped with breathable cellular insulation to regulate humidity inside wood crates, preventing critical leaf rot.</p>
            </div>
            <div className="bg-emerald-premium-dark/80 p-6 rounded-xl border border-emerald-premium-light/50">
              <div className="text-gold-warm font-mono font-bold text-sm mb-4">04. OFFICAL DOCUMENTATION</div>
              <h5 className="font-serif text-lg font-bold text-white mb-2">Customs Escrow Processing</h5>
              <p className="text-xs text-[#A2D3C4] leading-relaxed">Phytosanitary inspection, export quarantine stamp, and customized billing manifests are compiled with immediate air-freight prioritization.</p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}