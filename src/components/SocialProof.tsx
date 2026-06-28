/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { COMPLIANT_FEEDBACKS } from "../data";
import { ShieldCheck, CalendarRange, Medal, MessageSquareQuote, Star } from "lucide-react";
import { motion } from "motion/react";

export default function SocialProof() {
  return (
    <section className="bg-[#FAF9F5] py-16 md:py-24 border-b border-olive-100 relative overflow-hidden">
      {/* Decorative leaf watermarks */}
      <div className="absolute top-12 left-6 text-7xl font-sans opacity-10 select-none pointer-events-none">🌿</div>
      <div className="absolute bottom-12 right-6 text-7xl font-sans opacity-10 select-none pointer-events-none">🍃</div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Title */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-bold tracking-widest text-[#4c6640] uppercase bg-[#edf0e9] px-3.5 py-1.5 rounded-full inline-block">
            Relatos
          </span>
          <h2 className="text-3xl md:text-5xl font-serif text-olive-900 mt-4 tracking-tight leading-tight">
            Depoimentos
          </h2>
          <p className="text-base md:text-lg text-olive-650 mt-4 max-w-2xl mx-auto">
            Em conformidade ética com o Conselho Federal de Nutrição (CFN), não expomos fotos de antes e depois. Priorizamos o mais importante: 
            <span className="font-semibold block text-olive-800 mt-1">como você se sente e como sua relação com a alimentação é transformada.</span>
          </p>
        </div>

        {/* Testimonials grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4">
          {COMPLIANT_FEEDBACKS.map((fb, idx) => (
            <motion.div
              key={idx}
              whileHover={{ scale: 1.01 }}
              className="bg-white rounded-3xl p-6 md:p-8 border border-olive-100 shadow-xs relative flex flex-col justify-between"
            >
              <div className="space-y-4">
                {/* Visual quote icon and tag */}
                <div className="flex items-center justify-between">
                  <span className="text-4xl text-[#e06915]/80 font-serif leading-none select-none">“</span>
                  <span className="inline-block px-2.5 py-0.5 rounded-full bg-olive-50 text-[10px] font-extrabold uppercase text-[#4c6640]">
                    {fb.tag}
                  </span>
                </div>
                
                <p className="text-sm md:text-base text-olive-900 leading-relaxed font-medium">
                  "{fb.text}"
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-olive-100 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <img
                    src={fb.avatar}
                    alt={fb.author}
                    referrerPolicy="no-referrer"
                    className="w-12 h-12 rounded-full object-cover border-2 border-white shadow-sm flex-shrink-0"
                  />
                  <div>
                    <h4 className="text-xs font-bold text-olive-950 font-sans">{fb.author}</h4>
                    <p className="text-[10px] text-olive-500 mt-0.5 font-light">
                      {fb.role} • {fb.location}
                    </p>
                  </div>
                </div>
                
                <div className="flex flex-col items-end gap-1.5 flex-shrink-0">
                  <div className="flex items-center gap-0.5 text-amber-500">
                    <Star className="w-3.5 h-3.5 fill-current" />
                    <Star className="w-3.5 h-3.5 fill-current" />
                    <Star className="w-3.5 h-3.5 fill-current" />
                    <Star className="w-3.5 h-3.5 fill-current" />
                    <Star className="w-3.5 h-3.5 fill-current" />
                  </div>
                  <span className="text-[9px] text-[#4c6640] font-semibold bg-olive-50 px-2 py-0.5 rounded-full flex items-center gap-1">
                    ✓ Verificado
                  </span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
