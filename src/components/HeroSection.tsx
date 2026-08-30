import React from 'react';
import { Smartphone, Tablet, Monitor } from 'lucide-react';

export const HeroSection: React.FC = () => {
  return (
    <section id="hero-section" className="max-w-4xl mx-auto px-4 pt-6 pb-10 text-center">
      {/* Book Cover Header Typography */}
      <div className="inline-block max-w-3xl mx-auto my-2">
        <div className="flex items-center justify-center gap-3 text-xs sm:text-sm md:text-base font-bold tracking-[0.25em] text-[#9A7316] uppercase font-cinzel">
          <span className="h-[1px] w-6 sm:w-12 bg-[#C59B27]/40"></span>
          <span>ATLAS VISUAL</span>
          <span className="h-[1px] w-6 sm:w-12 bg-[#C59B27]/40"></span>
        </div>

        <h1 
          className="font-cinzel text-3xl sm:text-5xl md:text-6xl font-extrabold tracking-tight uppercase text-[#9A7316] my-1 sm:my-2 leading-tight"
        >
          ANATOMIA FACIAL
        </h1>

        <div className="flex items-center justify-center gap-3 text-xs sm:text-sm md:text-base font-bold tracking-[0.2em] text-[#2C2723] uppercase font-cinzel">
          <span className="h-[1px] w-6 sm:w-12 bg-[#C59B27]/40"></span>
          <span>PARA HARMONIZAÇÃO FACIAL</span>
          <span className="h-[1px] w-6 sm:w-12 bg-[#C59B27]/40"></span>
        </div>

        <div className="mt-3 mx-auto h-[2px] w-20 sm:w-28 bg-[#C59B27]/40" />
      </div>

      <h2 className="mt-6 text-lg sm:text-xl md:text-2xl lg:text-3xl font-bold text-[#1A1715] max-w-3xl mx-auto leading-snug">
        Tenha em mãos uma biblioteca visual para estudar, revisar e consultar a anatomia facial com muito mais clareza.
      </h2>

      <div className="my-7">
        <img
          src="https://i.ibb.co/4CM31Gz/pp-1.webp"
          alt="Atlas Visual de Anatomia Facial para Harmonização Facial"
          loading="eager"
          decoding="async"
          className="w-full max-w-2xl mx-auto drop-shadow-xl rounded-xl"
        />
      </div>

      <p className="text-base md:text-lg text-[#3D3630] max-w-2xl mx-auto leading-relaxed">
        Encontre músculos, ossos, vasos, nervos, camadas, tecidos e principais regiões da face em mapas visuais organizados para facilitar seus estudos e revisões.
      </p>

      <div className="mt-7">
        <a
          id="cta-hero"
          href="#oferta"
          className="inline-block max-w-full bg-[#16a34a] hover:bg-[#15803d] text-white font-extrabold uppercase rounded-full shadow-xl hover:scale-105 transition-all text-sm sm:text-lg md:text-xl px-6 sm:px-10 md:px-12 py-3.5 sm:py-4 md:py-5 whitespace-normal break-words leading-tight border-2 border-emerald-400/40"
        >
          QUERO ACESSAR AGORA →
        </a>
      </div>

      <div className="mt-6 flex flex-wrap items-center justify-center gap-1.5 text-xs sm:text-sm md:text-base font-semibold text-[#4A423A] leading-relaxed">
        <span>Você recebe acesso imediato após a compra para consultar pelo</span>
        <span className="inline-flex items-center gap-1 font-bold text-[#1A1715]">
          <Smartphone className="size-4 text-[#C59B27] shrink-0" aria-hidden="true" />
          celular,
        </span>
        <span className="inline-flex items-center gap-1 font-bold text-[#1A1715]">
          <Tablet className="size-4 text-[#C59B27] shrink-0" aria-hidden="true" />
          tablet
        </span>
        <span>ou</span>
        <span className="inline-flex items-center gap-1 font-bold text-[#1A1715]">
          <Monitor className="size-4 text-[#C59B27] shrink-0" aria-hidden="true" />
          computador.
        </span>
      </div>
    </section>
  );
};
