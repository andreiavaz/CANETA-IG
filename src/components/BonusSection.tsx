/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { BONUSES } from "../data";
import { Gift, Play, Flame, ShieldAlert, Sparkles, BookOpen } from "lucide-react";
import { motion } from "motion/react";

// Importing the exact generated bundle path
// @ts-ignore
import recipeBundleImg from "../assets/images/recipe_bundle_1781100383033.png";

export default function BonusSection() {
  return (
    <section className="bg-white py-16 md:py-24 border-b border-olive-100 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-sm font-bold tracking-wide text-amber-850 bg-amber-50 px-4 py-2 rounded-full inline-flex items-center gap-1.5 border border-amber-200">
            <span>🎁</span> Presente Especial por Tempo Limitado
          </span>
          <h2 className="text-2xl md:text-3xl lg:text-4xl font-serif text-olive-900 mt-6 tracking-tight leading-snug">
            Ao garantir seu acesso hoje, você não recebe apenas o Método.
          </h2>
          <div className="text-base md:text-lg text-olive-750 mt-5 max-w-2xl mx-auto space-y-4 font-sans leading-relaxed text-center">
            <p>
              Você também leva <strong className="font-bold text-[#10702d]">GRATUITAMENTE 3 ebooks de receitas</strong> para deixar seu dia delicioso sem cara de dieta + uma <strong className="font-bold text-[#10702d]">Masterclass em vídeo</strong>, para potencializar seus resultados.
            </p>
            <p className="text-sm md:text-base text-olive-650 font-semibold mt-2">
              Um pacote completo para acelerar sua jornada, sem pagar nada a mais por isso.
            </p>
          </div>
        </div>

        {/* Content layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Premium 3D bundle visualizer */}
          <div className="lg:col-span-5 flex justify-center items-center relative">
            <div className="absolute w-72 h-72 bg-gold-500/10 rounded-full filter blur-3xl -z-10" />
            <div className="absolute w-80 h-80 bg-olive-650/5 rounded-full filter blur-3xl -z-10 bottom-0" />

            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="relative w-full max-w-[360px] md:max-w-[420px] rounded-2xl overflow-hidden border-4 border-white shadow-2xl transform hover:scale-[1.01] transition-transform bg-cream-50"
            >
              <img 
                src={recipeBundleImg} 
                alt="Bônus Receitas Saudáveis e Masterclass de Suporte"
                referrerPolicy="no-referrer"
                className="w-full object-cover select-none"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-olive-950/20 to-transparent pointer-events-none" />
            </motion.div>
          </div>

          {/* Right Column: Descriptions grid */}
          <div className="lg:col-span-7 space-y-6">
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {BONUSES.map((bonus, idx) => {
                const isVideo = bonus.id === "b-4";
                
                return (
                  <div 
                    key={bonus.id}
                    className="p-5 rounded-2xl border border-olive-150 bg-[#FAF9F5] shadow-xs flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex items-center justify-between mb-4">
                        <span className={`w-9 h-9 rounded-xl flex items-center justify-center text-sm shadow-xs ${
                          isVideo ? "bg-amber-100 text-[#a37f44]" : "bg-olive-100 text-[#4c6640]"
                        }`}>
                          {isVideo ? <Play className="w-4 h-4 text-[#a37f44] fill-[#a37f44]" /> : <BookOpen className="w-4 h-4 text-[#4c6640]" />}
                        </span>
                        
                        <span className="text-[10px] font-extrabold text-gold-650 tracking-wider uppercase">
                          {bonus.tag}
                        </span>
                      </div>

                      <h3 className="font-serif text-base text-olive-950 font-bold leading-tight">
                        {bonus.title}
                      </h3>
                      
                      <p className="text-xs text-olive-600 mt-2 leading-relaxed">
                        {bonus.description}
                      </p>
                    </div>

                    <div className="mt-5 pt-3 border-t border-olive-100/50 flex items-center justify-between">
                      <span className="text-[10px] text-olive-400 font-bold uppercase">Preço normal</span>
                      <span className="text-xs text-gray-500 font-bold line-through">
                        R$ {bonus.retailPrice},00
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Micro warning about time limitations */}
            <div className="p-4 bg-orange-50 border border-orange-150 rounded-xl flex items-center gap-3">
              <Gift className="w-5 h-5 text-gold-500 animate-pulse flex-shrink-0" />
              <p className="text-xs text-olive-850 leading-relaxed font-sans">
                ⚠️ <span className="font-bold">Esses presentes de cortesia são garantidos apenas hoje.</span> O lote promocional de bônus gratuitos expira em breve à medida que novos usuários entram para a mentoria exclusiva.
              </p>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
