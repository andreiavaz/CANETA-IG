/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { ACCESS_PREMIUM, ACCESS_COMMON, ACCESS_PREMIUM_IG, ACCESS_COMMON_IG } from "../data";
import { Check, ShieldCheck, Lock, Star, Sparkles, MessageCircle, Info, HelpCircle } from "lucide-react";
import { motion } from "motion/react";

interface PricingSectionProps {
  isInstagram?: boolean;
}

export default function PricingSection({ isInstagram = false }: PricingSectionProps) {
  const premium = isInstagram ? ACCESS_PREMIUM_IG : ACCESS_PREMIUM;
  const common = isInstagram ? ACCESS_COMMON_IG : ACCESS_COMMON;

  const trackCheckout = (planName: string, price: number) => {
    if (typeof window !== "undefined" && (window as any).fbq) {
      (window as any).fbq("track", "InitiateCheckout", {
        content_name: planName,
        value: price,
        currency: "BRL"
      });
    }
  };

  return (
    <section id="planos" className="bg-cream-100 py-16 md:py-24 border-b border-olive-150">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* SECTION 8: ANCORAGEM DE VALOR (Value Anchoring table) - MOVED TO THE TOP AS REQUESTED */}
        <div className="max-w-3xl mx-auto bg-white border border-olive-150 rounded-2xl p-6 md:p-8 shadow-xs mb-8">
          <h3 className="font-serif text-lg md:text-xl text-olive-950 font-bold border-b border-olive-100 pb-4 flex items-center justify-between">
            <span>Quanto vale o seu resultado definitivo?</span>
            <span className="text-xs text-olive-500 font-sans font-medium">Balanço Real de Custos</span>
          </h3>
          
          <div className="space-y-3.5 my-6 text-sm">
            <div className="flex justify-between items-center text-gray-700">
              <span className="font-medium flex items-center gap-2">📖 Ebook Principal "A Dieta da Caneta"</span>
              <span className="text-gray-400 line-through">R$ 147</span>
            </div>
            <div className="flex justify-between items-center text-gray-700">
              <span className="font-medium flex items-center gap-2">🥗 Ebook Bônus "Receitas de Almoço"</span>
              <span className="text-gray-400 line-through">R$ 37</span>
            </div>
            <div className="flex justify-between items-center text-gray-700">
              <span className="font-medium flex items-center gap-2">🥪 Ebook Bônus "Receitas de Lanche"</span>
              <span className="text-gray-400 line-through">R$ 37</span>
            </div>
            <div className="flex justify-between items-center text-gray-700">
              <span className="font-medium flex items-center gap-2">🍲 Ebook Bônus "Receitas de Jantar"</span>
              <span className="text-gray-400 line-through">R$ 37</span>
            </div>
            <div className="flex justify-between items-center text-gray-700">
              <span className="font-medium flex items-center gap-2">🎥 Masterclass Exclusiva Clássica</span>
              <span className="text-[#a1a1aa] line-through">R$ 47</span>
            </div>

            <div className="flex justify-between items-center pt-4 border-t border-olive-100 font-bold text-olive-950 text-base">
              <span>Soma de todo o material (VALOR TOTAL)</span>
              <span className="text-red-650 font-semibold line-through">R$ 305,00</span>
            </div>
          </div>

          <div className="p-4 bg-olive-50 rounded-xl text-center text-xs md:text-sm text-olive-850 leading-relaxed font-semibold mb-6">
            ✨ Tudo isso que junto vale R$ 305, você leva hoje por uma pequena fração desse valor!
          </div>


        </div>

        {/* Section Title */}
        <div className="text-center max-w-3xl mx-auto mb-12 pt-8 border-t border-olive-200/40">
          <span className="text-xs font-bold tracking-widest text-[#4c6640] uppercase bg-[#edf0e9] px-3.5 py-1.5 rounded-full inline-block">
            Escolha seu acesso
          </span>
          <h2 className="text-3xl md:text-[42px] font-serif text-olive-900 mt-4 tracking-tight leading-tight">
            Mas calma! Preparei algo ainda melhor para você ter mais resultados 👇
          </h2>
          <p className="text-base md:text-lg text-olive-655 mt-4 max-w-2xl mx-auto">
            Compare e escolha o acesso ideal para o seu momento.
          </p>
        </div>

        {/* SECTION 9: ACCESS OPTION PLANS CARDS */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch pt-4 max-w-4xl mx-auto">
          
          {/* ACCESS PREMIUM CARD */}
          <div className="bg-white text-gray-900 rounded-[32px] p-6 md:p-8 pt-10 shadow-2xl border-4 border-brand-red relative flex flex-col justify-between">
            {/* Pop Best Seller badge */}
            <div className="absolute -top-4.5 left-1/2 transform -translate-x-1/2 bg-brand-red text-white text-[10px] font-black uppercase px-5 py-2 rounded-full shadow-md tracking-widest flex items-center gap-1.5 whitespace-nowrap">
              <span>👑 ⭐ MAIS COMPLETO</span>
            </div>

            <div>
              <div className="border-b border-gray-100 pb-5 mb-5">
                <div className="flex mb-2.5">
                  <span className="inline-flex items-center gap-1 bg-[#10702d] text-white text-[9px] font-black uppercase px-2.5 py-1 rounded-full shadow-sm border border-[#10702d]/20 tracking-wider w-fit">
                    ⭐️ Recomendado pela Andréia
                  </span>
                </div>
                <h3 className="font-serif text-[28px] md:text-[32px] text-zinc-950 font-bold tracking-tight">
                  Plano Resultado Completo
                </h3>

                <div className="flex items-baseline mt-4 mb-2">
                  <span className="text-3xl md:text-4xl font-extrabold font-serif text-brand-red">
                    R$ {premium.price}
                  </span>
                  <span className="text-xs text-gray-500 font-sans tracking-wide ml-2">
                    pagamento único
                  </span>
                </div>
              </div>

              {/* Items checklist */}
              <div className="space-y-4 mb-8">
                {premium.items.map((item, id) => {
                  const parts = item.split(" - ");
                  return (
                    <div key={id} className="flex items-start gap-2">
                      <span className="mt-0.5 flex-shrink-0 w-5 h-5 rounded-full border border-brand-red/20 bg-brand-red/5 text-brand-red flex items-center justify-center text-[10px] font-black">
                        ✓
                      </span>
                      <span className="text-xs md:text-sm text-gray-700 font-medium font-sans leading-relaxed text-left">
                        {parts.length > 1 ? (
                          <>
                            <strong className="font-bold text-zinc-950">{parts[0]}</strong> - {parts[1]}
                          </>
                        ) : (
                          item
                        )}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Huge Premium Checkout Button */}
            <div className="mt-auto">
              <a 
                href={premium.link}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackCheckout("Plano Resultado Completo", premium.price)}
                className="w-full text-center block bg-brand-red hover:bg-[#850a1b] text-white font-extrabold py-4 px-6 rounded-2xl shadow-lg transition-all uppercase tracking-wider font-sans cursor-pointer"
              >
                <div className="text-sm md:text-base leading-tight">QUERO ME PROTEGER DO REGANHO</div>
                <div className="text-xs md:text-sm font-bold opacity-90 mt-1 lowercase">por apenas {isInstagram ? ACCESS_PREMIUM_IG.installments : "5x 10,41"}</div>
              </a>
              <div className="flex items-center justify-center gap-1.5 text-[10px] text-gray-400 mt-3">
                <Lock className="w-3 h-3 text-brand-red" />
                <span>Eduzz processamento seguro de dados criptografados</span>
              </div>
            </div>

          </div>

          {/* ACCESS COMMON CARD */}
          <div className="bg-white text-gray-900 rounded-[32px] p-6 md:p-8 pt-10 shadow-lg border-2 border-brand-green relative flex flex-col justify-between">
            <div>
              <div className="border-b border-[#e9ece9] pb-5 mb-5">
                <span className="text-[10px] uppercase font-black text-brand-green tracking-widest">
                  OFERTA BÁSICA
                </span>
                
                <h3 className="font-serif text-[28px] md:text-[32px] text-zinc-950 font-bold tracking-tight mt-1">
                  Acesso Essencial
                </h3>

                <div className="flex items-baseline mt-4 mb-2">
                  <span className="text-3xl md:text-4xl font-extrabold font-serif text-brand-green">
                    R$ {common.price}
                  </span>
                  <span className="text-xs text-gray-500 font-sans tracking-wide ml-2">
                    pagamento único
                  </span>
                </div>
              </div>

              {/* Items checklist */}
              <div className="space-y-4 mb-8">
                {common.items.map((item, id) => (
                  <div key={id} className="flex items-start gap-2">
                    <span className="mt-0.5 flex-shrink-0 w-5 h-5 rounded-full border border-brand-green/20 bg-brand-green/5 text-brand-green flex items-center justify-center text-[10px] font-black">
                      ✓
                    </span>
                    <span className="text-xs md:text-sm text-gray-700 font-medium font-sans leading-relaxed text-left">
                      {item}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Huge Common Checkout Button */}
            <div className="mt-auto space-y-4">
              <p className="text-xs text-olive-750 italic leading-relaxed text-center font-medium font-sans px-2">
                "Ideal para quem quer começar agora. Mas não inclui o que protege seu resultado quando a caneta parar."
              </p>
              
              <a 
                href={common.link}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackCheckout("Acesso Essencial", common.price)}
                className="w-full text-center block bg-brand-green hover:bg-[#042d11] text-white font-extrabold py-4 px-6 rounded-2xl shadow-lg transition-all uppercase tracking-wider font-sans cursor-pointer"
              >
                <div className="text-sm md:text-base leading-tight">Quero o acesso essencial</div>
                <div className="text-xs md:text-sm font-bold opacity-90 mt-1 lowercase">por apenas {isInstagram ? ACCESS_COMMON_IG.installments : "5 x 5,98"}</div>
              </a>
              <div className="flex items-center justify-center gap-1.5 text-[10px] text-gray-400 mt-3">
                <Lock className="w-3 h-3 text-brand-green" />
                <span>Eduzz processamento seguro de dados criptografados</span>
              </div>
            </div>

          </div>

        </div>

        {/* GUARANTEE SUB-SECTION (Atendimento às exigências do código de defesa) */}
        <div className="mt-16 max-w-4xl mx-auto bg-white border border-[#CBD9CC] rounded-3xl p-6 md:p-10 shadow-sm">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
            
            {/* Visual seal illustration and styling */}
            <div className="md:col-span-4 flex flex-col items-center justify-center text-center">
              <div className="w-24 h-24 rounded-full border-4 border-dashed border-[#576f3c] flex items-center justify-center text-4xl mb-3 shadow-inner bg-cream-50 animate-spin-slow">
                🏆
              </div>
              <span className="text-[10px] text-[#576f3c] font-black uppercase tracking-wider">Risco Zero</span>
              <span className="text-xs text-olive-600 font-bold mt-1">7 Dias De Proteção</span>
            </div>

            {/* Real terms copy */}
            <div className="md:col-span-8 space-y-4">
              <h3 className="font-serif text-2xl text-olive-950 font-bold">
                Garantia Incondicional de 7 Dias
              </h3>
              
              <p className="text-sm text-olive-800 leading-relaxed font-sans">
                Compre, leia o guia inteiro, comece a aplicar. Se em 7 dias você sentir que não era pra você, é só me mandar uma mensagem e eu devolvo 100% do seu dinheiro, sem pergunta nenhuma, sem complicação. O risco é todo meu.
              </p>

              <p className="text-xs text-[#4c6640] italic font-semibold leading-relaxed">
                👉 A única coisa que você não pode é ficar mais um dia na caneta sem saber o que comer e prejudicando sua massa magra.
              </p>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}
