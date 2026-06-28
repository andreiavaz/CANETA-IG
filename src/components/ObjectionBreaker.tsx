/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { OBJECTIONS } from "../data";
import { Check } from "lucide-react";
import { motion } from "motion/react";

export default function ObjectionBreaker() {
  return (
    <section className="bg-white py-16 md:py-24 border-b border-olive-100">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-5xl font-serif text-olive-900 tracking-tight leading-tight">
            A Dieta da Caneta é para você que:
          </h2>
        </div>

        {/* The 10 Objections Clean Grid Layout */}
        <div className="space-y-4">
          {OBJECTIONS.map((obj, i) => (
            <motion.div
              key={obj.id}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.05 }}
              className="flex items-start gap-4 p-5 rounded-2xl border border-olive-100/60 bg-cream-50/30 hover:bg-cream-50/60 transition-colors"
            >
              <div className="mt-0.5 flex-shrink-0">
                <div className="w-6 h-6 rounded-full bg-olive-100 flex items-center justify-center text-olive-800">
                  <Check className="w-3.5 h-3.5 stroke-[3.5]" />
                </div>
              </div>

              <div className="flex-grow">
                <p className="text-sm md:text-[15px] font-medium text-olive-950 leading-relaxed">
                  {obj.situation}
                </p>
              </div>
              
              <div className="flex-shrink-0 text-xl filter drop-shadow-sm select-none">
                {obj.emoji}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Conclusion statement */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="mt-12 p-6 md:p-8 bg-olive-900 text-cream-50 rounded-2xl text-center shadow-xl border border-olive-950 relative overflow-hidden"
        >
          {/* Subtle background glow */}
          <div className="absolute -top-12 -left-12 w-32 h-32 bg-gold-400/10 rounded-full blur-2xl" />
          <div className="absolute -bottom-12 -right-12 w-32 h-32 bg-olive-700/20 rounded-full blur-2xl" />

          <p className="text-base md:text-lg font-serif font-medium leading-relaxed max-w-2xl mx-auto relative z-10">
            "Se você se identificou com pelo menos uma dessas situações, esse guia foi criado para você."
          </p>
          
          <div className="mt-5 relative z-10 flex justify-center">
            <a 
              href="#planos"
              className="inline-flex items-center justify-center bg-gold-500 hover:bg-gold-600 text-olive-950 text-xs font-bold px-6 py-3 rounded-xl transition-all shadow-md uppercase tracking-wider"
            >
              Quero Garantir Meu Guia Agora
            </a>
          </div>
        </motion.div>

      </div>
    </section>
  );
}
