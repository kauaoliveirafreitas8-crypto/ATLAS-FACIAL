import React from 'react';
import { Clock, Zap, Check } from 'lucide-react';

export const PricingSection: React.FC = () => {
  return (
    <section id="oferta" className="py-14 px-4 bg-[#1A1715]">
      <div className="max-w-4xl mx-auto text-center mb-10">
        <h2 className="text-sm sm:text-base font-bold text-[#E5C365] mb-2 flex items-center justify-center gap-2 uppercase tracking-widest font-cinzel">
          <Clock className="size-4 shrink-0 text-[#E5C365]" aria-hidden="true" />
          <span>ÚLTIMA CHANCE — OFERTA POR TEMPO LIMITADO</span>
        </h2>
        <p className="text-xl sm:text-2xl md:text-3xl font-extrabold text-[#FAF8F5]">
          Escolha a opção ideal para você:
        </p>
      </div>

      <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-6 items-stretch">
        {/* Plano Básico */}
        <div className="bg-[#FAF8F5] p-6 sm:p-7 rounded-2xl shadow-xl border border-[#C59B27]/30 flex flex-col justify-between text-left">
          <div>
            <h3 className="text-xl sm:text-2xl font-extrabold text-center text-[#1A1715] mb-6 font-cinzel uppercase">
              PLANO BÁSICO
            </h3>

            <ul className="space-y-3 mb-6 text-[#1A1715]">
              <li className="flex gap-2 items-start text-xs sm:text-sm">
                <Check className="size-4 text-[#16a34a] shrink-0 mt-0.5" aria-hidden="true" />
                <span>Atlas Visual de Anatomia para Harmonização Facial</span>
              </li>
              <li className="flex gap-2 items-start text-xs sm:text-sm">
                <Check className="size-4 text-[#16a34a] shrink-0 mt-0.5" aria-hidden="true" />
                <span>Mapas anatômicos ilustrados em alta definição</span>
              </li>
              <li className="flex gap-2 items-start text-xs sm:text-sm">
                <Check className="size-4 text-[#16a34a] shrink-0 mt-0.5" aria-hidden="true" />
                <span>Acesso vitalício ao material</span>
              </li>
              <li className="flex gap-2 items-start text-xs sm:text-sm">
                <Check className="size-4 text-[#16a34a] shrink-0 mt-0.5" aria-hidden="true" />
                <span>Download imediato após a compra</span>
              </li>
            </ul>
          </div>

          <div className="mt-auto pt-4 border-t border-[#C59B27]/20">
            <div className="text-center mb-4">
              <p className="text-[#6B6055] text-xs font-semibold">
                DE <span className="line-through">R$47</span> POR APENAS:
              </p>
              <p className="text-4xl sm:text-5xl font-black text-[#1A1715] my-1">
                R$19,90
              </p>
              <p className="text-xs text-[#6B6055]">Pagamento único</p>
            </div>

            <a
              id="checkout-plano-basico"
              href="https://pay.kiwify.com.br/nV9CLaH"
              target="_blank"
              rel="noopener noreferrer"
              className="block w-full text-center bg-[#1A1715] text-[#FAF8F5] font-bold py-3.5 sm:py-4 rounded-full hover:bg-[#2B2520] transition-colors shadow-md border border-[#C59B27]/40 text-sm sm:text-base font-cinzel tracking-wide"
            >
              QUERO O PLANO BÁSICO →
            </a>
          </div>
        </div>

        {/* Plano Completo */}
        <div className="bg-[#FFFFFF] text-[#1A1715] p-6 sm:p-7 rounded-2xl shadow-2xl border-4 border-[#C59B27] relative flex flex-col justify-between text-left">
          <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-[#C59B27] text-[#1A1715] px-5 py-1 rounded-full font-extrabold text-xs sm:text-sm flex items-center gap-1.5 shadow-md whitespace-nowrap font-cinzel tracking-wider">
            <Zap className="size-4 shrink-0 fill-[#1A1715]" aria-hidden="true" />
            <span>MAIS VENDIDO & RECOMENDADO</span>
          </div>

          <div>
            <p className="text-center text-[#9A7316] font-bold text-xs mt-2 flex items-center justify-center gap-1 uppercase tracking-wider font-cinzel">
              <Clock className="size-3.5 shrink-0 text-[#9A7316]" aria-hidden="true" />
              <span>OFERTA ESPECIAL COM TODOS OS BÔNUS</span>
            </p>

            <h3 className="text-xl sm:text-2xl font-black text-center my-2 text-[#1A1715] font-cinzel uppercase">
              PLANO COMPLETO
            </h3>
            <p className="text-center font-bold text-xs sm:text-sm mb-1 text-[#9A7316] uppercase font-cinzel tracking-wider">
              Atlas Completo + 4 Bônus Exclusivos
            </p>
            <p className="text-xs text-center mb-4 text-[#6B6055]">
              Leve o Atlas mais todos os materiais complementares em um único pacote.
            </p>

            <img
              src="https://i.ibb.co/4CM31Gz/pp-1.webp"
              alt="Plano Completo - Atlas Visual + Bônus"
              loading="eager"
              decoding="async"
              className="w-full max-w-xs mx-auto mb-4 drop-shadow-md rounded-lg"
            />

            <ul className="space-y-2 mb-5 text-xs sm:text-sm">
              <li className="flex gap-2 items-start text-[#1A1715] font-medium">
                <Check className="size-4 text-[#16a34a] shrink-0 mt-0.5" aria-hidden="true" />
                <span>Atlas Visual de Anatomia para Harmonização Facial</span>
              </li>
              <li className="flex gap-2 items-start text-[#1A1715] font-medium">
                <Check className="size-4 text-[#16a34a] shrink-0 mt-0.5" aria-hidden="true" />
                <span>Anatomia óssea, músculos, vasos e nervos</span>
              </li>
              <li className="flex gap-2 items-start text-[#1A1715] font-medium">
                <Check className="size-4 text-[#16a34a] shrink-0 mt-0.5" aria-hidden="true" />
                <span>Camadas, tecidos e regiões da face</span>
              </li>
              <li className="flex gap-2 items-start text-[#1A1715] font-medium">
                <Check className="size-4 text-[#16a34a] shrink-0 mt-0.5" aria-hidden="true" />
                <span>Pontos e referências anatômicas</span>
              </li>
            </ul>

            {/* Bônus em Cards */}
            <div className="space-y-2 mb-6">
              <div className="bg-[#FAF8F5] border border-[#C59B27]/40 p-2.5 rounded-xl flex items-center gap-2.5 shadow-2xs">
                <span className="text-base shrink-0">🎁</span>
                <span className="text-xs font-bold text-[#1A1715]">
                  BÔNUS #1 — Guia Visual de Anatomia Facial por Regiões
                </span>
              </div>
              <div className="bg-[#FAF8F5] border border-[#C59B27]/40 p-2.5 rounded-xl flex items-center gap-2.5 shadow-2xs">
                <span className="text-base shrink-0">🎁</span>
                <span className="text-xs font-bold text-[#1A1715]">
                  BÔNUS #2 — Guia Visual das Relações Anatômicas da Face
                </span>
              </div>
              <div className="bg-[#FAF8F5] border border-[#C59B27]/40 p-2.5 rounded-xl flex items-center gap-2.5 shadow-2xs">
                <span className="text-base shrink-0">🎁</span>
                <span className="text-xs font-bold text-[#1A1715]">
                  BÔNUS #3 — Mapa Visual das Zonas de Atenção Anatômica
                </span>
              </div>
              <div className="bg-[#FAF8F5] border border-[#C59B27]/40 p-2.5 rounded-xl flex items-center gap-2.5 shadow-2xs">
                <span className="text-base shrink-0">🎁</span>
                <span className="text-xs font-bold text-[#1A1715]">
                  BÔNUS #4 — Guia Visual do Envelhecimento Facial por Camadas
                </span>
              </div>
            </div>
          </div>

          <div className="mt-auto pt-4 border-t border-[#C59B27]/30">
            <div className="text-center mb-4">
              <p className="text-[#6B6055] text-xs font-semibold">
                DE <span className="line-through">R$97</span> POR APENAS:
              </p>
              <p className="text-5xl sm:text-6xl font-black text-[#16a34a] my-1">
                R$29,90
              </p>
              <p className="text-xs text-[#6B6055]">Pagamento único • Acesso vitalício</p>
            </div>

            <a
              id="checkout-plano-completo"
              href="https://pay.kiwify.com.br/5q7747G"
              target="_blank"
              rel="noopener noreferrer"
              className="block w-full text-center bg-[#16a34a] hover:bg-[#15803d] text-white font-extrabold py-4 rounded-full hover:scale-105 transition-transform shadow-xl text-base sm:text-lg border-2 border-emerald-400/40"
            >
              QUERO O PLANO COMPLETO →
            </a>
          </div>
        </div>
      </div>

      <div className="max-w-3xl mx-auto text-center text-[#FBF4E2] mt-10 text-sm sm:text-base space-y-2">
        <p>
          São apenas R$10 a mais para levar, além do Atlas Visual, quatro materiais complementares para aprofundar seus estudos de Anatomia Facial.
        </p>
        <p className="font-bold text-[#E5C365]">
          Se você quer uma biblioteca mais completa para estudar, revisar e consultar, o Plano Completo oferece o maior valor.
        </p>
      </div>
    </section>
  );
};
