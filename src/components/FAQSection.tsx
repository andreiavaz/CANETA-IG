/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { FAQS } from "../data";
import { ChevronDown, HelpCircle } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

export default function FAQSection() {
  const [openId, setOpenId] = useState<string | null>(FAQS[0].id);

  const toggleFaq = (id: string) => {
    setOpenId(openId === id ? null : id);
  };

  return (
    <section className="bg-white py-16 md:py-24 border-b border-olive-100">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center mb-16">
          <span className="text-xs font-bold tracking-widest text-[#4c6640] uppercase bg-[#edf0e9] px-3.5 py-1.5 rounded-full inline-block">
            Esclareça suas Dúvidas
          </span>
          <h2 className="text-3xl md:text-5xl font-serif text-olive-900 mt-4 tracking-tight leading-tight">
            Perguntas Frequentes FAQ
          </h2>
          <p className="text-sm md:text-base text-olive-600 mt-3">
            Tem alguma dúvida sobre o funcionamento do material ou da entrega? Encontre a resposta rápida abaixo.
          </p>
        </div>

        {/* FAQs list accordion container */}
        <div className="space-y-3.5">
          {FAQS.map((faq) => {
            const isOpen = openId === faq.id;
            
            return (
              <div 
                key={faq.id}
                className="border border-olive-150 rounded-xl overflow-hidden transition-all duration-200"
              >
                <button
                  type="button"
                  onClick={() => toggleFaq(faq.id)}
                  className="w-full text-left p-5 bg-cream-50 hover:bg-[#FAF9F5] flex items-center justify-between gap-4 focus:outline-none cursor-pointer"
                >
                  <span className="font-sans text-sm md:text-base font-semibold text-olive-950 flex items-center gap-2">
                    <HelpCircle className="w-4 h-4 text-[#4c6640] flex-shrink-0" />
                    {faq.question}
                  </span>
                  
                  <span className={`w-6 h-6 rounded-full bg-white border border-olive-150 flex items-center justify-center text-olive-800 transition-transform duration-300 ${
                    isOpen ? "rotate-180 bg-olive-50 border-olive-350" : ""
                  }`}>
                    <ChevronDown className="w-4 h-4" />
                  </span>
                </button>

                {isOpen && (
                  <div className="p-5 bg-white border-t border-olive-100 animate-slideDown">
                    <p className="text-xs md:text-sm text-olive-800 leading-relaxed font-sans">
                      {faq.answer}
                    </p>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Footer help line */}
        <div className="mt-12 text-center p-5 bg-olive-50 border border-olive-150 rounded-2xl">
          <p className="text-xs text-olive-700">
            Ainda restou alguma dúvida específica? Fale diretamente com o nosso suporte técnico e clínico através do e-mail: 
            <span className="font-bold block text-olive-900 mt-1">andreianutricaoclinica@gmail.com</span>
          </p>
        </div>

      </div>
    </section>
  );
}
