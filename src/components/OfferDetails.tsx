/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { TANGIBLES, INSIDE_CONTENT } from "../data";
import { BookOpen, Check, FileCheck, Eye, EyeOff, Lock, Sparkles } from "lucide-react";
import { motion } from "motion/react";

export default function OfferDetails() {
  const [revealSecrets, setRevealSecrets] = useState(false);

  return (
    <section className="bg-white py-16 md:py-24 border-b border-olive-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* SECTION 4: What You'll Learn (Tangibilização) */}
        <div>
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-xs font-bold tracking-widest text-olive-650 uppercase bg-olive-100 px-3.5 py-1.5 rounded-full inline-block">
              CRONOGRAMA METABÓLICO
            </span>
            <h2 className="text-3xl md:text-5xl font-serif text-olive-900 mt-4 tracking-tight leading-tight">
              O que você vai aprender com o Ebook
            </h2>
            <p className="text-base md:text-lg text-olive-600 mt-4 leading-relaxed max-w-2xl mx-auto">
              Toda a estratégia científica traduzida em um plano prático de leitura rápida, focado na manutenção do seu bem-estar e preservação da massa magra.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {TANGIBLES.map((learnItem, index) => (
              <motion.div
                key={index}
                whileHover={{ y: -4 }}
                className="bg-[#FAF9F5] rounded-2xl p-6 border border-olive-150 shadow-xs flex flex-col justify-between"
              >
                <div>
                  <div className="w-12 h-12 rounded-full bg-olive-100/80 flex items-center justify-center font-bold text-[#4c6640] text-sm mb-5">
                    0{index + 1}
                  </div>
                  <p className="text-base font-semibold text-olive-950 font-sans leading-snug">
                    {learnItem}
                  </p>
                </div>
                <div className="flex items-center gap-1 text-xs text-[#576f3c] font-bold uppercase tracking-wider mt-6 pt-3 border-t border-olive-100/50">
                  <Check className="w-3.5 h-3.5" />
                  <span>Método Protegido</span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
