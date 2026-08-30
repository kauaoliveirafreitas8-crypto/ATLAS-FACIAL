import React from 'react';
import { motion } from 'motion/react';
import { Flame } from 'lucide-react';
import { Bonus } from '../types';

const bonuses: Bonus[] = [
  {
    id: 1,
    title: 'Guia Visual de Anatomia Facial por Regiões',
    description:
      'Um guia organizado por regiões da face para visualizar as principais estruturas anatômicas de cada área e facilitar a localização durante os estudos.',
    originalPrice: 'R$19,90',
    image: 'https://i.ibb.co/mVCW92sX/bonus-01.webp',
    tag: 'BÔNUS #1',
  },
  {
    id: 2,
    title: 'Guia Visual das Relações Anatômicas da Face',
    description:
      'Mapas que mostram a relação entre músculos, vasos, nervos, tecidos, gordura e estruturas ósseas em diferentes regiões da face.',
    originalPrice: 'R$27',
    image: 'https://i.ibb.co/k60YrRqJ/bonus-02.webp',
    tag: 'BÔNUS #2',
  },
  {
    id: 3,
    title: 'Mapa Visual das Zonas de Atenção Anatômica',
    description:
      'Um material visual para identificar regiões da face que apresentam estruturas anatômicas importantes e merecem atenção especial durante o estudo.',
    originalPrice: 'R$37',
    image: 'https://i.ibb.co/8D3LnJ2X/bonus-03.webp',
    tag: 'BÔNUS #3',
  },
  {
    id: 4,
    title: 'Guia Visual do Envelhecimento Facial por Camadas',
    description:
      'Visualize as principais alterações anatômicas relacionadas ao envelhecimento facial, organizadas por camadas e estruturas.',
    originalPrice: 'R$47',
    image: 'https://i.ibb.co/G4MYkcmg/bonus-04.webp',
    tag: 'BÔNUS #4',
  },
];

export const BonusSection: React.FC = () => {
  return (
    <section id="bonus-exclusivos" className="py-14 px-4 bg-[#1A1715] text-white text-center">
      <p className="text-xs sm:text-sm font-bold tracking-[0.2em] text-[#C59B27] uppercase font-cinzel mb-2">
        PRESENTES ESPECIAIS
      </p>
      <h2 className="text-2xl sm:text-3xl md:text-5xl font-extrabold mb-2 uppercase text-[#FAF8F5]">
        E Não Para Por Aí…
      </h2>
      <p className="text-base sm:text-lg md:text-xl italic mt-3 mb-4 text-[#FBF4E2]">
        Você Também Vai Receber 4 Bônus Exclusivos
      </p>

      <div className="flex justify-center mb-10">
        <span className="inline-flex items-center gap-2 bg-[#C59B27] text-[#1A1715] rounded-full px-5 py-2 text-xs sm:text-sm font-black tracking-wide shadow-md font-cinzel">
          <Flame className="size-4 shrink-0 fill-[#1A1715]" aria-hidden="true" />
          4 BÔNUS EXCLUSIVOS INCLUÍDOS
        </span>
      </div>

      <div className="max-w-6xl mx-auto grid sm:grid-cols-2 md:grid-cols-4 gap-6">
        {bonuses.map((bonus) => (
          <div
            key={bonus.id}
            className="bg-[#FAF8F5] p-5 rounded-2xl text-[#1A1715] text-left shadow-xl border border-[#C59B27]/30 hover:border-[#C59B27] transition-all flex flex-col justify-between"
          >
            <div>
              <div className="text-center text-[#C59B27] text-lg mb-2">★★★★★</div>
              <img
                src={bonus.image}
                alt={bonus.title}
                loading="eager"
                decoding="async"
                className="h-52 mx-auto mb-3 object-contain drop-shadow-md"
              />
              <div className="flex justify-center mb-3">
                <span className="bg-[#1A1715] text-[#E5C365] border border-[#C59B27]/50 px-4 sm:px-5 py-1 rounded-full font-bold text-xs uppercase font-cinzel tracking-wider">
                  🎁 {bonus.tag}
                </span>
              </div>
              <h4 className="text-sm sm:text-base font-extrabold mb-2 text-[#1A1715] leading-snug">{bonus.title}</h4>
              <p className="text-xs sm:text-sm text-[#4A423A] mb-4 leading-relaxed">{bonus.description}</p>
            </div>

            <div className="border border-[#C59B27]/40 bg-[#F5F2EB] rounded-xl py-2.5 px-3 text-center text-xs sm:text-sm font-bold mt-auto flex items-center justify-center gap-2 shadow-2xs">
              <span className="text-[#3D3630]">
                De: <span className="line-through text-red-600 font-bold">{bonus.originalPrice}</span>
              </span>
              <motion.span
                animate={{
                  boxShadow: [
                    '0 0 0 0px rgba(22, 163, 74, 0.6)',
                    '0 0 0 6px rgba(22, 163, 74, 0)',
                    '0 0 0 0px rgba(22, 163, 74, 0.6)',
                  ],
                  backgroundColor: ['#16a34a', '#15803d', '#16a34a'],
                }}
                transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
                className="bg-[#16a34a] text-white font-black text-xs sm:text-sm px-3 py-1 rounded-full uppercase tracking-wider inline-flex items-center select-none shadow-xs"
              >
                GRÁTIS
              </motion.span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};
