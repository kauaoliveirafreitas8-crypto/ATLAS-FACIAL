import React from 'react';
import { Zap, Check } from 'lucide-react';

const deliverables = [
  'Atlas Visual de Anatomia para Harmonização Facial',
  'Anatomia óssea, músculos, vasos e nervos',
  'Camadas, tecidos e regiões da face',
  'Pontos e referências anatômicas',
  'Guia Visual de Anatomia Facial por Regiões',
  'Guia Visual das Relações Anatômicas da Face',
  'Mapa Visual das Zonas de Atenção Anatômica',
  'Guia Visual do Envelhecimento Facial por Camadas',
];

export const WhatYouGetSection: React.FC = () => {
  return (
    <section id="o-que-vai-receber" className="py-14 px-4 bg-[#FAF8F5] text-center">
      <div className="max-w-4xl mx-auto mb-8">
        <p className="text-xs sm:text-sm font-bold tracking-[0.2em] text-[#9A7316] uppercase font-cinzel mb-2">
          PACOTE COMPLETO
        </p>
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold uppercase text-[#1A1715]">
          Tudo o que você vai receber
        </h2>
      </div>

      <div className="max-w-xl mx-auto rounded-3xl p-6 md:p-8 border-2 border-[#C59B27] bg-gradient-to-br from-[#1A1715] to-[#2B2520] shadow-2xl">
        <div className="flex justify-center mb-4">
          <span className="inline-flex items-center gap-1.5 bg-[#C59B27] text-[#1A1715] rounded-full px-5 py-1.5 text-xs sm:text-sm font-black tracking-wide shadow-md font-cinzel">
            <Zap className="size-4 shrink-0 fill-[#1A1715]" aria-hidden="true" />
            ACESSO IMEDIATO
          </span>
        </div>

        <img
          src="https://i.ibb.co/4CM31Gz/pp-1.webp"
          alt="Atlas Visual de Harmonização Facial - Tudo o que você vai receber"
          loading="eager"
          decoding="async"
          className="w-full max-w-md mx-auto my-4 drop-shadow-xl rounded-lg"
        />

        <ul className="max-w-md mx-auto space-y-3 text-left text-[#FBF4E2] border-t border-[#C59B27]/40 pt-4">
          {deliverables.map((item, idx) => (
            <li
              key={idx}
              className="flex gap-2.5 items-center border-b border-[#C59B27]/20 pb-3 font-medium text-white text-sm sm:text-base last:border-b-0"
            >
              <Check className="size-5 text-[#E5C365] shrink-0" aria-hidden="true" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};
