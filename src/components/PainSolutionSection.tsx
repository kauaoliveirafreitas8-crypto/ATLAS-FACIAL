import React from 'react';
import { AlertCircle } from 'lucide-react';

export const PainSolutionSection: React.FC = () => {
  return (
    <section id="pain-solution" className="bg-[#FAF8F5]">
      {/* Urgency/pain header bar */}
      <div className="bg-[#1A1715] text-[#FAF8F5] py-5 px-4 text-center border-y border-[#C59B27]/30">
        <h2 className="text-base sm:text-xl md:text-2xl font-bold flex items-center justify-center gap-2 flex-wrap font-cinzel">
          <AlertCircle className="size-5 sm:size-6 shrink-0 text-[#E5C365]" aria-hidden="true" />
          <span>A maioria dos profissionais conhece a técnica — falta organização visual</span>
        </h2>
      </div>

      {/* Dark container with solution and CTA */}
      <div className="px-4 py-12">
        <div className="max-w-2xl mx-auto rounded-3xl p-8 md:p-10 text-center text-white shadow-2xl bg-gradient-to-br from-[#1F1B18] to-[#2B2520] border-2 border-[#C59B27]/50">
          <p className="font-cinzel text-xl sm:text-2xl md:text-3xl font-extrabold mb-4 leading-tight gold-gradient-text uppercase">
            Pare de procurar a anatomia em materiais espalhados
          </p>
          <p className="text-base sm:text-lg md:text-xl mb-7 text-[#FBF4E2] leading-relaxed">
            Tenha músculos, ossos, vasos, nervos, camadas e regiões da face organizados em um único Atlas Visual para facilitar seus estudos e revisões.
          </p>
          <a
            id="cta-pain-solution"
            href="#oferta"
            className="inline-block max-w-full bg-[#16a34a] hover:bg-[#15803d] text-white font-extrabold uppercase rounded-full shadow-xl hover:scale-105 transition-all text-sm sm:text-lg md:text-xl px-6 sm:px-10 md:px-12 py-3.5 sm:py-4 md:py-5 whitespace-normal break-words leading-tight border-2 border-emerald-400/40"
          >
            QUERO ACESSAR AGORA →
          </a>
        </div>
      </div>
    </section>
  );
};
