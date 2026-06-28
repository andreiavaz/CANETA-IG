/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from "react";
import { APP_TITLE, APP_SUBTITLE, MAIN_PROMISE_1, MAIN_PROMISE_2 } from "../data";
import { ArrowRight, Flame, ShieldCheck, Sparkles, Zap } from "lucide-react";
import { motion } from "motion/react";

// Importing the exact generated image
// @ts-ignore
import coverImg from "../assets/images/ebook_cover_1781100367732.png";

interface HeaderProps {
  isInstagram?: boolean;
}

export default function Header({ isInstagram = false }: HeaderProps) {
  const [timeLeft, setTimeLeft] = useState(15 * 60);

  useEffect(() => {
    const savedTime = localStorage.getItem("countdown_dietacaneta_15m");
    let initialTime = 15 * 60;
    if (savedTime) {
      const parsed = parseInt(savedTime, 10);
      if (!isNaN(parsed) && parsed > 0) {
        initialTime = parsed;
      }
    }
    setTimeLeft(initialTime);

    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          const resetVal = 15 * 60;
          localStorage.setItem("countdown_dietacaneta_15m", resetVal.toString());
          return resetVal;
        }
        const newVal = prev - 1;
        localStorage.setItem("countdown_dietacaneta_15m", newVal.toString());
        return newVal;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`;
  };

  return (
    <header className="relative overflow-hidden bg-gradient-to-b from-[#FCFAF6] via-[#FAF6ED] to-white border-b border-olive-200">
      {/* Delicate background decorative gradients for a high-end designer touch */}
      <div className="absolute top-[-10%] left-[-10%] w-[45%] h-[55%] bg-brand-green/3 rounded-full filter blur-3xl -z-10" />
      <div className="absolute bottom-[-5%] right-[-5%] w-[35%] h-[45%] bg-brand-red/2 rounded-full filter blur-3xl -z-10" />

      {/* 15-minute Limited Time Banner */}
      <div className="bg-brand-red text-white py-3 px-4 text-center text-xs md:text-sm font-bold tracking-wider flex items-center justify-center gap-2 shadow-sm font-sans z-20 relative">
        <span className="inline-flex h-2 w-2 rounded-full bg-brand-yellow animate-pulse" />
        <span className="uppercase text-[10px] md:text-xs tracking-widest text-[#fcf8f2]">Oferta de lançamento · expira em</span>
        <span className="bg-white/15 px-2.5 py-0.5 rounded font-mono text-xs md:text-sm font-black tracking-widest text-brand-yellow">
          {formatTime(timeLeft)}
        </span>
      </div>

      {isInstagram && (
        <div className="bg-[#10702d] text-white py-2 px-4 text-center text-xs font-bold tracking-wide flex items-center justify-center gap-1.5 shadow-inner font-sans z-20 relative border-b border-[#0c5622]">
          <span>🎁</span>
          <span>Você está em uma página de oferta exclusiva para seguidores do Instagram!</span>
        </div>
      )}

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-16 md:py-20">
        


        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center mt-10 md:mt-12">
          
          {/* Main Copy Column */}
          <div className="lg:col-span-7 flex flex-col space-y-6 text-left">
            
            {/* Tag / Category Badge */}
            <div className="inline-flex items-center gap-1.5 self-start px-3 py-1.5 rounded-full bg-brand-red/5 text-brand-red text-[11px] font-black tracking-widest uppercase border border-brand-red/10">
              <Sparkles className="w-3.5 h-3.5 text-brand-yellow fill-brand-yellow animate-pulse" />
              <span>Série Nutrição GLP-1</span>
            </div>

            {/* Headline and ad matching title */}
            <div className="space-y-2">
              <h1 className="text-3xl md:text-4xl lg:text-5xl font-extrabold text-brand-green uppercase tracking-tight leading-snug font-sans">
                Está Usando Caneta Emagrecedora e Não Sabe o Que Comer?
              </h1>
            </div>

            {/* Complementary description */}
            <div className="space-y-2 mt-1">
              <p className="text-sm md:text-base text-olive-750 font-sans leading-relaxed max-w-2xl font-medium">
                {MAIN_PROMISE_1}
              </p>
              <p className="text-xs md:text-sm text-olive-650 italic font-sans leading-relaxed">
                {MAIN_PROMISE_2}
              </p>
            </div>

            {/* The 4 Iconic Circle Benefits from the creative ad */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-2">
              
              {/* Benefit 1 */}
              <div className="bg-white/90 border border-olive-150 rounded-2xl p-3 flex flex-col items-center text-center shadow-xs">
                <div className="w-10 h-10 rounded-full border border-brand-red/50 flex items-center justify-center text-brand-red bg-brand-red/5">
                  <Flame className="w-5 h-5 fill-current" />
                </div>
                <div className="mt-3 flex flex-col leading-tight">
                  <span className="font-bold text-brand-green text-[10px] uppercase">Menos Fome</span>
                  <span className="font-bold text-brand-green text-[10px] uppercase mt-0.5">E Mais</span>
                  <span className="font-black text-brand-red text-[10px] uppercase tracking-wide mt-0.5">Saciedade</span>
                </div>
              </div>

              {/* Benefit 2 */}
              <div className="bg-white/90 border border-olive-150 rounded-2xl p-3 flex flex-col items-center text-center shadow-xs">
                <div className="w-10 h-10 rounded-full border border-brand-red/50 flex items-center justify-center text-lg bg-brand-red/5">
                  💪
                </div>
                <div className="mt-3 flex flex-col leading-tight">
                  <span className="font-bold text-brand-green text-[10px] uppercase">Preserva</span>
                  <span className="font-bold text-brand-green text-[10px] uppercase mt-0.5">Massa</span>
                  <span className="font-black text-brand-red text-[10px] uppercase tracking-wide mt-0.5">Muscular</span>
                </div>
              </div>

              {/* Benefit 3 */}
              <div className="bg-white/90 border border-olive-150 rounded-2xl p-3 flex flex-col items-center text-center shadow-xs">
                <div className="w-10 h-10 rounded-full border border-brand-red/50 flex items-center justify-center text-brand-red bg-brand-red/5">
                  <Zap className="w-4.5 h-4.5 fill-current" />
                </div>
                <div className="mt-3 flex flex-col leading-tight">
                  <span className="font-bold text-brand-green text-[10px] uppercase">Mais</span>
                  <span className="font-bold text-brand-green text-[10px] uppercase mt-0.5">Energia E</span>
                  <span className="font-black text-brand-red text-[10px] uppercase tracking-wide mt-0.5">Disposição</span>
                </div>
              </div>

              {/* Benefit 4 */}
              <div className="bg-white/90 border border-olive-150 rounded-2xl p-3 flex flex-col items-center text-center shadow-xs">
                <div className="w-10 h-10 rounded-full border border-brand-red/50 flex items-center justify-center text-brand-red bg-brand-red/5">
                  <ShieldCheck className="w-5 h-5 fill-current" />
                </div>
                <div className="mt-3 flex flex-col leading-tight">
                  <span className="font-bold text-brand-green text-[10px] uppercase">Menos</span>
                  <span className="font-bold text-brand-green text-[10px] uppercase mt-0.5">Efeitos</span>
                  <span className="font-black text-brand-red text-[10px] uppercase tracking-wide mt-0.5">Colaterais</span>
                </div>
              </div>

            </div>

            {/* Quick Pricing Button (styled as a high-converting green option) */}
            <div className="pt-6 flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
              <a 
                href="#planos"
                className="inline-flex items-center justify-center bg-[#10702d] hover:bg-[#0c5722] text-white font-black px-8 py-4.5 rounded-[20px] shadow-xl hover:shadow-emerald-900/10 transition-all duration-200 transform hover:-translate-y-0.5 text-center group text-base select-none cursor-pointer"
              >
                <span className="flex items-center gap-1.5 uppercase font-sans tracking-wide">
                  <span>QUERO EMAGRECER COM SEGURANÇA</span>
                  <ArrowRight className="w-4.5 h-4.5 group-hover:translate-x-1 transition-transform stroke-[2.5]" />
                </span>
              </a>
              <div className="flex flex-col justify-center">
                <div className="flex items-center gap-2 text-xs text-brand-green font-bold">
                  <ShieldCheck className="w-5 h-5 text-brand-red flex-shrink-0" />
                  <span>Garantia de Satisfação de 7 dias</span>
                </div>
                <span className="text-[10px] text-olive-500 font-medium pl-7 block">Acesso imediato enviado por e-mail</span>
              </div>
            </div>

          </div>

          {/* Book Image Cover Column with custom floating stickers */}
          <div className="lg:col-span-5 flex justify-center items-center relative pt-8 lg:pt-0">
            {/* Soft lights */}
            <div className="absolute top-0 right-1/4 w-80 h-80 bg-brand-yellow/10 rounded-full filter blur-3xl -z-10" />
            <div className="absolute bottom-4 left-1/4 w-80 h-80 bg-brand-green/5 rounded-full filter blur-3xl -z-10" />

            <div className="relative z-10 w-full max-w-[310px] md:max-w-[370px]">
              
              {/* Premium Book Mockup Showcase */}
              <motion.div 
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8, ease: "easeOut" }}
                className="relative rounded-[20px] shadow-[0_25px_60px_-15px_rgba(6,53,21,0.28)] overflow-hidden border border-white/40 transform hover:rotate-1 hover:scale-[1.01] transition-transform duration-300 bg-[#FCFAF5]"
              >
                <img 
                  src={coverImg} 
                  alt="Ebook Cover - A Dieta da Caneta por Andréia Vaz"
                  referrerPolicy="no-referrer"
                  className="w-full object-cover select-none"
                />
              </motion.div>

              {/* Floating Rosette Sticker 1: Left */}
              <div className="absolute -bottom-6 -left-8 md:-left-12 rotate-[-8deg] bg-brand-green text-brand-yellow border-[3px] border-dashed border-white font-sans rounded-full w-[104px] h-[104px] flex flex-col items-center justify-center shadow-xl z-20 text-center select-none">
                <div className="leading-none text-center flex flex-col items-center justify-center">
                  <span className="text-lg">📖</span>
                  <p className="text-[10px] text-white font-extrabold uppercase mt-1 leading-none">GUIA</p>
                  <p className="text-[10px] text-brand-yellow font-black uppercase tracking-wider mt-0.5 leading-none">COMPLETO</p>
                </div>
              </div>

              {/* Floating Rosette Sticker 2: Right */}
              <div className="absolute -top-6 -right-6 md:-right-10 rotate-[12deg] bg-brand-red text-white border-[3px] border-dashed border-white font-sans rounded-full w-[112px] h-[112px] flex flex-col items-center justify-center shadow-xl z-20 text-center select-none">
                <div className="leading-none text-center flex flex-col items-center justify-center">
                  <span className="text-xl">🎁</span>
                  <p className="text-[9px] text-brand-yellow font-black uppercase tracking-wide leading-none">2 BÔNUS</p>
                  <p className="text-xs text-white font-black uppercase mt-0.5 leading-none">INCRÍVEIS</p>
                  <span className="text-[8px] text-white/70 font-semibold uppercase mt-1 leading-none">Inclusos</span>
                </div>
              </div>

              {/* Mini Stamp - price callout */}
              <div className="absolute top-[45%] -right-10 md:-right-14 bg-white border-2 border-brand-red py-2 px-3 rounded-lg shadow-xl -rotate-6 flex flex-col items-center justify-center z-20">
                <p className="text-[8px] text-brand-green font-extrabold uppercase tracking-widest leading-none">APENAS</p>
                <p className="text-sm text-brand-red font-black mt-1 leading-none">R$ 27,00</p>
              </div>

            </div>
          </div>

        </div>
      </div>
    </header>
  );
}
