/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from "react";
import Header from "./components/Header";
import ObjectionBreaker from "./components/ObjectionBreaker";
import OfferDetails from "./components/OfferDetails";
import SocialProof from "./components/SocialProof";
import BonusSection from "./components/BonusSection";
import PricingSection from "./components/PricingSection";
import FAQSection from "./components/FAQSection";
import AuthorSection from "./components/AuthorSection";
import { ArrowUp, ShoppingCart, Lock, ShieldCheck, Heart } from "lucide-react";

export default function App() {
  const [showSticky, setShowSticky] = useState(false);
  const [isInstagram, setIsInstagram] = useState(false);

  useEffect(() => {
    // Set document title dynamically
    document.title = "Método D.I.E.T.A. da Caneta | Andréia Vaz - Nutricionista";

    // Detect Instagram context
    const pathname = window.location.pathname.toLowerCase();
    const search = window.location.search.toLowerCase();
    if (
      pathname === "/instagram" || 
      pathname === "/ig" || 
      search.includes("instagram") || 
      search.includes("src=ig") || 
      search.includes("ref=ig")
    ) {
      setIsInstagram(true);
    }

    const handleScroll = () => {
      if (window.scrollY > 700) {
        setShowSticky(true);
      } else {
        setShowSticky(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="min-h-screen text-olive-950 font-sans flex flex-col justify-between selection:bg-gold-500 selection:text-olive-950">
      
      {/* 1. HERO HEADER AREA (Includes Promessa e Capa Mockup) */}
      <Header isInstagram={isInstagram} />

      {/* 2. OBJECTIONS DISPELLER SECTION {"A Dieta da Caneta é para você que"} */}
      <ObjectionBreaker />

      {/* 4 & 5. TANGIBILIZATION & CHAPTER SECRETS INSIDE DETAILED GREEN BENTO */}
      <OfferDetails />

      {/* 6. ETHICAL TESTIMONIALS (Sensations feedback & Authority banner) */}
      <SocialProof />

      {/* 7. GIFT BONUSES (Included Recipe eBooks & Video Masterclass) */}
      <BonusSection />

      {/* 8 & 9. ANCHOR PRICE MATRIX, PLANS COMPASS (R$27 vs R$47) & RISK-FREE GUARANTEE */}
      <PricingSection isInstagram={isInstagram} />

      {/* 10. EXPANDABLE CLINICAL FAQ ACCORDION */}
      <FAQSection />

      {/* 11. AUTHOR BIO, ETHICS DECAL & CONTACTS */}
      <AuthorSection />

      {/* STANDALONE SECURE FOOTER */}
      <footer className="bg-olive-950 text-olive-100 py-8 border-t border-olive-800 text-center text-xs md:text-sm">
        <div className="max-w-4xl mx-auto px-4 space-y-4">
          <p className="text-olive-300">© 2026 Todos os direitos reservados.</p>
          <p className="text-olive-400 text-xs leading-relaxed max-w-2xl mx-auto">
            Este produto não exclui consulta médica e /ou nutricional.
          </p>
        </div>
      </footer>

      {/* FLOATING ACTION BOTTOM CONVERSION BAR */}
      <div className={`fixed bottom-0 inset-x-0 bg-white/95 backdrop-blur-md border-t border-olive-150 py-3.5 px-4 shadow-2xl z-40 flex items-center justify-between transition-all duration-300 transform ${
        showSticky ? "translate-y-0" : "translate-y-full"
      }`}>
        <div className="max-w-7xl mx-auto w-full flex items-center justify-between gap-4">
          
          <div className="hidden sm:flex items-center gap-3">
            <span className="text-xl">📖</span>
            <div>
              <p className="text-xs font-bold text-brand-green">Método A Dieta da Caneta</p>
              <p className="text-[10px] text-olive-500">De <span className="line-through">R$305</span> por apenas <strong className="text-brand-red">R$27 / R$47</strong></p>
            </div>
          </div>

          <div className="flex items-center gap-3 w-full sm:w-auto justify-end">
            <button 
              type="button"
              onClick={scrollToTop}
              className="p-2 ml-1 rounded-xl bg-olive-100 hover:bg-olive-200 text-olive-850 cursor-pointer transition-colors"
              title="Voltar ao topo"
            >
              <ArrowUp className="w-4 h-4" />
            </button>
            <a 
              href="#planos"
              className="flex-grow sm:flex-grow-0 inline-flex items-center justify-center gap-2 bg-brand-yellow hover:bg-[#ebd21c] text-brand-red border-2 border-brand-red text-xs font-extrabold px-5 py-3 rounded-xl transition-all shadow-md cursor-pointer uppercase tracking-wider"
            >
              <ShoppingCart className="w-3.5 h-3.5 stroke-[2.5]" />
              <span>Garantir Vaga Promocional</span>
            </a>
          </div>

        </div>
      </div>

    </div>
  );
}
