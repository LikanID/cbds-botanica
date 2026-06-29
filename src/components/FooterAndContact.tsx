import React, { useState, useImperativeHandle, forwardRef } from "react";
import { Building, CheckCircle, FileText, Globe, Leaf, Mail, MapPin, Phone, Send, User } from "lucide-react";
import { PREMIUM_CATALOGUE } from "./Catalogue";

interface FooterAndContactProps {
  selectedPlant: string;
  setSelectedPlant: (id: string) => void;
  inquiryMessage: string;
  setInquiryMessage: (msg: string) => void;
}

export interface FooterAndContactRef {
  scrollIntoView: () => void;
}

const FooterAndContact = forwardRef<FooterAndContactRef, FooterAndContactProps>(
  ({ selectedPlant, setSelectedPlant, inquiryMessage, setInquiryMessage }, ref) => {
    const internalRef = React.useRef<HTMLDivElement>(null);

    useImperativeHandle(ref, () => ({
      scrollIntoView: () => {
        if (internalRef.current) {
          internalRef.current.scrollIntoView({ behavior: "smooth", block: "start" });
        }
      }
    }));

    const [buyerName, setBuyerName] = useState("");
    const [buyerEmail, setBuyerEmail] = useState("");
    const [companyName, setCompanyName] = useState("");
    const [destinationRegion, setDestinationRegion] = useState("EU");
    const [isSubmitted, setIsSubmitted] = useState(false);
    const [generatedInquiryId, setGeneratedInquiryId] = useState("");

    const handleFormSubmission = (e: React.FormEvent) => {
      e.preventDefault();
      if (!buyerName || !buyerEmail) return;

      const randomHex = Math.floor(1000 + Math.random() * 9000);
      const dateCode = new Date().getFullYear();
      const cleanId = `CBDS-PHYTO-${destinationRegion}-${dateCode}-${randomHex}`;
      
      setGeneratedInquiryId(cleanId);
      setIsSubmitted(true);
    };

    const handleWhatsAppDirect = () => {
      const plantObj = PREMIUM_CATALOGUE.find(p => p.id === selectedPlant);
      const plantText = plantObj ? `${plantObj.name} (Botanical: ${plantObj.scientificName})` : "General Rare Tropical Plant Varieties";
      
      const messageText = `*CBDS BOTANICA - EXPORT INQUIRY*
---------------------------------------
*Importer Name:* ${buyerName || "Global Client"}
*Company:* ${companyName || "N/A"}
*Destination Hub:* ${destinationRegion === "EU" ? "Europe Union (e.g. Netherlands / Germany)" : destinationRegion === "ASIA" ? "Asia-Pacific Region (e.g. Tokyo / Singapore)" : "Other International Port"}
*Specimen of Interest:* ${plantText}
*Custom Details:* ${inquiryMessage || "We request a custom catalog sheet, live photo/video proof, and wholesale air-freight quotation parameters."}`;

      window.open(`https://api.whatsapp.com/send?phone=6289682322106&text=${encodeURIComponent(messageText)}`, "_blank");
    };

    const resetForm = () => {
      setIsSubmitted(false);
      setBuyerName("");
      setBuyerEmail("");
      setCompanyName("");
      setSelectedPlant("general");
      setInquiryMessage("");
    };

    return (
      <>
        <section ref={internalRef} id="contact_section" className="py-24 bg-beige-dark/30 relative border-t border-gold-warm/20">
          <div className="max-w-7xl mx-auto px-6">
            <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-start">
              
              <div className="lg:col-span-5 flex flex-col space-y-8">
                <div>
                  <p className="text-xs uppercase tracking-[0.25em] font-sans text-gold-warm font-extrabold flex items-center gap-2 mb-2">
                    <Mail className="w-4 h-4 text-gold-warm" /> BORDERS & ESCROW PROTOCOL
                  </p>
                  <h2 className="text-4xl md:text-5xl font-serif font-light italic text-emerald-premium leading-tight">Inquire Export Pricing</h2>
                  <p className="text-stone-600 text-xs uppercase tracking-widest font-sans mt-3 max-w-xl leading-relaxed">Our professional export desk works on close custom schedules with importers, botanical chains, and commercial greenhouse operators inside Europe and Asia.</p>
                </div>

                <div className="space-y-4 border-l border-[#c5a059]/40 pl-6">
                  <div className="flex items-start space-x-4 py-2">
                    <div className="text-emerald-premium mt-0.5"><MapPin className="w-4 h-4 text-gold-warm" /></div>
                    <div>
                      <span className="block text-[9px] uppercase font-sans tracking-widest text-[#c5a059] font-bold">Corporate Nursery</span>
                      <span className="font-serif italic font-bold text-[#1e4d3b] text-base leading-tight block mt-0.5">Bogor Nursery & Logistics Hub, West Java, Indonesia</span>
                    </div>
                  </div>
                  <div className="flex items-start space-x-4 py-2">
                    <div className="text-emerald-premium mt-0.5"><Mail className="w-4 h-4 text-gold-warm" /></div>
                    <div>
                      <span className="block text-[9px] uppercase font-sans tracking-widest text-[#c5a059] font-bold">Direct Broker Inbox</span>
                      <span className="font-mono text-xs font-semibold text-[#1e4d3b] leading-tight block mt-0.5">export@cbds-botanica.com</span>
                    </div>
                  </div>
                  <div className="flex items-start space-x-4 py-2">
                    <div className="text-emerald-premium mt-0.5"><Phone className="w-4 h-4 text-gold-warm" /></div>
                    <div>
                      <span className="block text-[9px] uppercase font-sans tracking-widest text-[#c5a059] font-bold">Hotline & WhatsApp Desk</span>
                      <span className="font-mono text-xs font-semibold text-[#1e4d3b] leading-tight block mt-0.5">+62 896-8232-2106</span>
                    </div>
                  </div>
                  <div className="flex items-start space-x-4 py-2">
                    <div className="text-emerald-premium mt-0.5"><FileText className="w-4 h-4 text-gold-warm" /></div>
                    <div>
                      <span className="block text-[9px] uppercase font-sans tracking-widest text-[#c5a059] font-bold">Phytosanitary ID Code</span>
                      <span className="font-mono text-xs font-semibold text-stone-500 leading-tight block mt-0.5">ID-PHYTO-REG-0472/WJ</span>
                    </div>
                  </div>
                </div>

                <div className="p-6 bg-white border border-[#1e4d3b]/10 rounded-xl shadow-sm">
                  <h4 className="font-serif italic font-bold text-lg text-emerald-premium mb-1">Importation Compliances Approved</h4>
                  <p className="text-xs text-stone-600 leading-relaxed mb-4">We verify each quarantine dossier carefully. Approved for direct clean entry in Rotterdam (Netherlands), Hamburg (Germany), Incheon (South Korea), Yokohama, and custom ports globally.</p>
                  <div className="flex flex-wrap gap-2 pt-2 border-t border-gold-warm/20">
                    <span className="bg-[#1e4d3b]/5 text-[#1e4d3b] text-[9px] font-bold px-2.5 py-1 rounded border border-[#1e4d3b]/10 uppercase tracking-wider font-mono">EU Regulation (EC) 2016/2031</span>
                    <span className="bg-[#1e4d3b]/5 text-[#1e4d3b] text-[9px] font-bold px-2.5 py-1 rounded border border-[#1e4d3b]/10 uppercase tracking-wider font-mono">MAFF Quarantine Compliant</span>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-7 bg-white p-8 md:p-10 rounded-2xl shadow-xl border border-gold-warm/20 relative overflow-hidden">
                <div className="absolute top-0 left-0 right-0 h-1.5 bg-emerald-premium" />
                
                {!isSubmitted ? (
                  <form id="export_inquiry_form" onSubmit={handleFormSubmission} className="space-y-6">
                    <div className="border-b border-gold-warm pb-4 mb-2">
                      <h3 className="text-2xl font-serif text-emerald-premium font-extrabold italic">Documentary Clearance Request</h3>
                      <p className="text-stone-500 text-xs mt-1 uppercase tracking-widest font-sans">Specify target consignment region & specimens of interest.</p>
                    </div>

                    <div className="grid md:grid-cols-2 gap-6">
                      <div className="space-y-1">
                        <label className="block text-[10px] font-bold uppercase tracking-wider text-stone-500 flex items-center gap-1 font-sans">
                          <User className="w-3.5 h-3.5 text-gold-warm" /> Importer Name <span className="text-red-500">*</span>
                        </label>
                        <input type="text" required value={buyerName} onChange={(e) => setBuyerName(e.target.value)} placeholder="e.g. Dr. Thomas Heiko" className="w-full text-sm px-4 py-3 rounded border border-stone-200 outline-none focus:border-gold-warm focus:ring-1 focus:ring-[#c5a059] bg-stone-50/40" />
                      </div>
                      <div className="space-y-1">
                        <label className="block text-[10px] font-bold uppercase tracking-wider text-stone-500 flex items-center gap-1 font-sans">
                          <Mail className="w-3.5 h-3.5 text-gold-warm" /> Corporate Contact Email <span className="text-red-500">*</span>
                        </label>
                        <input type="email" required value={buyerEmail} onChange={(e) => setBuyerEmail(e.target.value)} placeholder="purchasing@heikobotanics.de" className="w-full text-sm px-4 py-3 rounded border border-stone-200 outline-none focus:border-gold-warm focus:ring-1 focus:ring-[#c5a059] bg-stone-50/40" />
                      </div>
                    </div>

                    <div className="grid md:grid-cols-2 gap-6">
                      <div className="space-y-1">
                        <label className="block text-[10px] font-bold uppercase tracking-wider text-stone-500 flex items-center gap-1 font-sans">
                          <Building className="w-3.5 h-3.5 text-gold-warm" /> Company / Wholesaler
                        </label>
                        <input type="text" value={companyName} onChange={(e) => setCompanyName(e.target.value)} placeholder="e.g. Heiko Green Imports Gmbh" className="w-full text-sm px-4 py-3 rounded border border-stone-200 outline-none focus:border-gold-warm focus:ring-1 focus:ring-[#c5a059] bg-stone-50/40" />
                      </div>
                      <div className="space-y-1">
                        <label className="block text-[10px] font-bold uppercase tracking-wider text-stone-500 flex items-center gap-1 font-sans">
                          <Globe className="w-3.5 h-3.5 text-gold-warm" /> Destination Customs Hub <span className="text-red-500">*</span>
                        </label>
                        <select value={destinationRegion} onChange={(e) => setDestinationRegion(e.target.value)} className="w-full text-sm px-4 py-3 rounded border border-stone-200 outline-none focus:border-gold-warm bg-stone-50/40 appearance-none font-semibold text-[#1e4d3b]">
                          <option value="EU">European Union (Rotterdam / Frankfurt Ports)</option>
                          <option value="ASIA">Asia-Pacific Region (Yokohama / Singapore Ports)</option>
                          <option value="NCSA">North & South America Customs</option>
                          <option value="OTHER">Other Customs Port Regions</option>
                        </select>
                      </div>
                    </div>

                    <div className="space-y-1">
                      <label className="block text-[10px] font-bold uppercase tracking-wider text-stone-500 flex items-center gap-1 font-sans">
                        <Leaf className="w-3.5 h-3.5 text-gold-warm" /> Prime Specimen of Interest
                      </label>
                      <select value={selectedPlant} onChange={(e) => setSelectedPlant(e.target.value)} className="w-full text-sm px-4 py-3 rounded border border-stone-200 outline-none focus:border-gold-warm bg-stone-50/40 font-extrabold text-[#1e4d3b] italic font-serif">
                        <option value="general">-- General Curated Catalogue Collection --</option>
                        {PREMIUM_CATALOGUE.map(p => (
                          <option key={p.id} value={p.id}>{p.name} ({p.scientificName})</option>
                        ))}
                      </select>
                    </div>

                    <div className="space-y-1">
                      <label className="block text-[10px] font-bold uppercase tracking-wider text-stone-500 font-sans">Message & Custom Carriage Packaging Metrics</label>
                      <textarea rows={4} value={inquiryMessage} onChange={(e) => setInquiryMessage(e.target.value)} placeholder="Specify requested species breakdown counts..." className="w-full text-sm px-4 py-3 rounded border border-stone-200 outline-none focus:border-gold-warm focus:ring-1 focus:ring-[#c5a059] bg-stone-50/40 block" />
                    </div>

                    <div className="flex flex-col sm:flex-row gap-4 pt-4 border-t border-stone-100">
                      <button type="submit" className="flex-1 bg-emerald-premium hover:bg-emerald-premium-light text-white font-sans text-xs font-bold uppercase tracking-widest py-4 rounded flex items-center justify-center space-x-2 shadow-sm">
                        <Send className="w-4 h-4 text-gold-warm" /><span>Submit Official Inquiry</span>
                      </button>
                      <button type="button" onClick={handleWhatsAppDirect} className="bg-transparent border border-[#128C7E] hover:bg-[#128C7E]/5 text-[#128C7E] font-sans text-xs font-bold uppercase tracking-widest px-6 py-4 rounded flex items-center justify-center space-x-2">
                        <span className="text-sm font-mono leading-none">💬</span><span>Dispatch via WhatsApp Broker</span>
                      </button>
                    </div>
                    <p className="text-[10px] text-center text-stone-400 font-sans tracking-wide">By submitting, your request is safely enqueued in CBDS Botanica's escrow console.</p>
                  </form>
                ) : (
                  <div id="receipt_submission_screen" className="text-center py-6 flex flex-col items-center space-y-6">
                    <div className="w-16 h-16 bg-emerald-premium/5 text-emerald-premium rounded-full flex items-center justify-center border-2 border-gold-warm"><CheckCircle className="w-8 h-8 text-[#c5a059]" /></div>
                    <div>
                      <h3 className="font-serif italic text-3xl font-extrabold text-[#1e4d3b]">Clearance Ticket Approved</h3>
                      <p className="text-xs text-stone-600 mt-2 font-sans uppercase tracking-widest">Your commercial inquiry has entered our botanical clearance terminal.</p>
                    </div>
                    <div className="w-full max-w-md bg-stone-50 border border-gold-warm/40 p-6 rounded text-left relative overflow-hidden font-mono text-xs text-stone-700">
                      <div className="absolute top-2 right-2 bg-emerald-premium text-[8px] font-extrabold text-[#c5a059] px-2.5 py-1 rounded uppercase tracking-widest">CBDS PASSPORT ISSUED</div>
                      <p className="border-b border-gold-warm/40 pb-2 font-serif text-emerald-premium text-sm font-extrabold italic">CONS REGISTRY: {generatedInquiryId}</p>
                      <div className="space-y-2 pt-2">
                        <p><strong>RECIPIENT PORT:</strong> {destinationRegion === "EU" ? "HAMBURG / ROTTERDAM DOCKS" : destinationRegion === "ASIA" ? "TOKYO / SINGAPORE DOCKS" : "GLOBAL TRADE HUBS"}</p>
                        <p><strong>IMPORTER CONVERGENCE:</strong> {buyerName} ({companyName || "Private Wholesaler"})</p>
                        <p><strong>SPECIMENS REQ:</strong> {selectedPlant === "general" ? "General Curated Catalogue Collection" : PREMIUM_CATALOGUE.find(p => p.id === selectedPlant)?.name}</p>
                        <p><strong>INQUIRY TIMESTAMP:</strong> {new Date().toLocaleDateString()} - WIB / UTC+7</p>
                      </div>
                    </div>
                    <div className="flex flex-col gap-3 w-full max-w-md">
                      <button onClick={handleWhatsAppDirect} className="w-full bg-[#128C7E] hover:bg-[#075e54] text-white font-sans text-xs font-bold uppercase tracking-widest py-4 rounded flex items-center justify-center space-x-2"><span className="text-sm font-mono">💬</span><span>Bridge Immediately to WhatsApp Broker</span></button>
                      <button onClick={resetForm} className="text-[#1e4d3b] hover:text-[#c5a059] text-[11px] uppercase tracking-widest font-bold py-2 border border-stone-200 rounded">Create Another Botanical Request</button>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </section>

        {/* COMPREHENSIVE FOOTER */}
        <footer id="footer_container" className="bg-[#1e4d3b] text-[#f9f7f2]/80 border-t border-stone-200/10">
          <div className="max-w-7xl mx-auto px-6 py-16 grid md:grid-cols-2 lg:grid-cols-4 gap-12 text-sm">
            <div className="space-y-4">
              <div className="flex items-center space-x-3 text-white">
                <div className="bg-[#c5a059] text-[#1e4d3b] p-1.5 rounded"><Leaf className="w-5 h-5" /></div>
                <span className="font-serif italic text-2xl font-bold">CBDS Botanica</span>
              </div>
              <p className="text-xs text-[#f9f7f2]/70 leading-relaxed">We cultivate, sanitize, and export the world's most exquisite tropical houseplants natively from Bogor, West Java, Indonesia.</p>
            </div>
            <div className="space-y-4">
              <h4 className="font-serif italic text-white font-extrabold text-lg tracking-wide">Botanical Assets</h4>
              <ul className="space-y-2.5 text-xs text-[#f9f7f2]/60">
                <li>Aroids (Araceae) Line</li><li>Premium Platyceriums</li><li>Variegated Masterpieces</li>
              </ul>
            </div>
            <div className="space-y-4">
              <h4 className="font-serif italic text-white font-extrabold text-lg tracking-wide">Logistical Accrediations</h4>
              <ul className="space-y-2.5 text-xs text-[#f9f7f2]/60">
                <li>CITES Export Permit</li><li>USDA-APHIS Inspections</li><li>EC Directive 2016</li>
              </ul>
            </div>
            <div className="space-y-4">
              <h4 className="font-serif italic text-white font-extrabold text-lg tracking-wide">Authorized Trading Regions</h4>
              <div className="p-3 bg-white/5 border border-white/10 rounded font-mono text-[10px] text-[#f9f7f2]/50">
                <span className="block text-gold-warm text-[9px] uppercase tracking-wider mb-1 font-sans font-bold">NURSERY EXPORT HOURS</span>
                <span>Mon - Fri: 08:00 - 17:00 Jakarta (WIB / UTC+7)</span>
              </div>
            </div>
          </div>
          <div className="bg-[#123327] border-t border-[#f9f7f2]/10 text-center py-6 text-[10px] text-[#f9f7f2]/40 font-mono tracking-wide">
            <p>© 2026 CBDS Botanica Co. All rights reserved. Cultivating legal premium tropical heritage natively and globally.</p>
          </div>
        </footer>
      </>
    );
  }
);

FooterAndContact.displayName = "FooterAndContact";
export default FooterAndContact;