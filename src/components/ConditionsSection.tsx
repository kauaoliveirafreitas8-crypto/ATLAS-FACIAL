import React from 'react';
import { Images } from '../assets/images';

const conditionsList = [
  {
    icon: '🦴',
    title: 'Ossos da Face',
    description: 'Mapas visuais das principais estruturas ósseas e pontos de referência da face.',
  },
  {
    icon: '💪',
    title: 'Músculos Faciais',
    description: 'Identifique os principais músculos da expressão facial e sua localização anatômica.',
  },
  {
    icon: '🩸',
    title: 'Vascularização',
    description: 'Visualize os principais trajetos e regiões relacionadas à vascularização facial.',
  },
  {
    icon: '🧠',
    title: 'Inervação',
    description: 'Mapas dos principais nervos e seus territórios de distribuição na face.',
  },
  {
    icon: '🔬',
    title: 'Camadas e Tecidos',
    description: 'Visualize a organização anatômica da face em diferentes planos e camadas.',
  },
  {
    icon: '📍',
    title: 'Anatomia por Região',
    description: 'Consulte mapas específicos de testa, glabela, olhos, nariz, malar, lábios, mento, mandíbula e outras regiões.',
  },
  {
    icon: '📐',
    title: 'Referências Anatômicas',
    description: 'Mapas com pontos, linhas, proporções e referências importantes para o estudo facial.',
  },
  {
    icon: '🗺️',
    title: 'Mapas Integrados',
    description: 'Conecte diferentes estruturas em mapas visuais para facilitar a revisão da anatomia facial.',
  },
];

const protocolImages = [
  { src: 'https://i.ibb.co/twyyCyDB/06.webp', alt: 'Atlas Visual de Anatomia Facial - Mapa 06' },
  { src: 'https://i.ibb.co/Kx106dW5/02.webp', alt: 'Atlas Visual de Anatomia Facial - Mapa 02' },
  { src: 'https://i.ibb.co/HLsdpY5Q/08.webp', alt: 'Atlas Visual de Anatomia Facial - Mapa 08' },
  { src: 'https://i.ibb.co/Wp7MgxQ7/01.webp', alt: 'Atlas Visual de Anatomia Facial - Mapa 01' },
  { src: 'https://i.ibb.co/93sxcVQL/10.webp', alt: 'Atlas Visual de Anatomia Facial - Mapa 10' },
  { src: 'https://i.ibb.co/zTBthjry/03.webp', alt: 'Atlas Visual de Anatomia Facial - Mapa 03' },
  { src: 'https://i.ibb.co/Jw7YqjNn/11.webp', alt: 'Atlas Visual de Anatomia Facial - Mapa 11' },
  { src: 'https://i.ibb.co/Z6zNpfbg/05.webp', alt: 'Atlas Visual de Anatomia Facial - Mapa 05' },
  { src: 'https://i.ibb.co/ccqM05Vp/12.webp', alt: 'Atlas Visual de Anatomia Facial - Mapa 12' },
  { src: 'https://i.ibb.co/Tqv74L01/04.webp', alt: 'Atlas Visual de Anatomia Facial - Mapa 04' },
  { src: 'https://i.ibb.co/9xwGjGT/09.webp', alt: 'Atlas Visual de Anatomia Facial - Mapa 09' },
  { src: 'https://i.ibb.co/qLcnrxXM/07.webp', alt: 'Atlas Visual de Anatomia Facial - Mapa 07' },
];

export const ConditionsSection: React.FC = () => {
  const repeatedImages = [...protocolImages, ...protocolImages];

  return (
    <section id="condicoes-clinicas" className="py-14 bg-[#1A1715] text-white">
      <div className="max-w-4xl mx-auto px-4 text-center">
        <p className="text-xs sm:text-sm font-bold tracking-[0.2em] text-[#C59B27] uppercase font-cinzel mb-2">
          CONTEÚDO VISUAL COMPLETO
        </p>
        <h2 className="text-xl sm:text-2xl md:text-4xl font-extrabold mb-8 text-[#FAF8F5] leading-tight">
          Veja algumas das estruturas e regiões que você encontrará no Atlas
        </h2>
      </div>

      <div className="px-4">
        <img
          src="https://i.ibb.co/8L1qvw0w/ilustrativa.webp"
          alt="Estruturas e Regiões Anatômicas Faciais"
          loading="eager"
          decoding="async"
          referrerPolicy="no-referrer"
          className="w-full max-w-2xl mx-auto mb-8 rounded-2xl border-2 border-[#C59B27]/40 p-2 bg-black/20 shadow-2xl"
        />
      </div>

      {/* Infinite scrolling carousel of protocol pages */}
      <div className="w-full overflow-hidden mb-6">
        <div
          className="flex gap-4 sm:gap-5 w-max items-center animate-scroll-x"
          style={{ animationDuration: '20s' }}
        >
          {repeatedImages.map((img, idx) => (
            <img
              key={`${img.src}-${idx}`}
              src={img.src}
              alt={img.alt}
              loading="eager"
              decoding="async"
              referrerPolicy="no-referrer"
              className="h-[28rem] sm:h-[38rem] md:h-[52rem] w-[82vw] max-w-[20rem] sm:w-[24rem] sm:max-w-none md:w-[34rem] shrink-0 rounded-xl object-contain shadow-xl border border-[#C59B27]/30 bg-[#241F1B]"
            />
          ))}
        </div>
      </div>

      {/* 8 Condition cards */}
      <div className="max-w-4xl mx-auto px-4 mt-10 text-center text-white/90">
        <p className="text-base sm:text-lg font-semibold mb-6 text-[#FBF4E2]">
          Mapas visuais organizados para facilitar seus estudos — incluindo:
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8 max-w-3xl mx-auto">
          {conditionsList.map((item, index) => (
            <div
              key={index}
              className="bg-[#FAF8F5] p-5 rounded-xl shadow-md border border-[#C59B27]/30 hover:border-[#C59B27] text-left transition-all hover:shadow-lg flex flex-col justify-start"
            >
              <div className="flex items-center gap-2.5 mb-2">
                <span className="text-2xl leading-none shrink-0">{item.icon}</span>
                <p className="text-base font-bold text-[#1A1715] leading-snug">{item.title}</p>
              </div>
              <p className="text-sm text-[#4A423A] leading-relaxed">{item.description}</p>
            </div>
          ))}
        </div>

        <a
          id="cta-conditions"
          href="#oferta"
          className="inline-block max-w-full bg-[#16a34a] hover:bg-[#15803d] text-white font-extrabold uppercase rounded-full shadow-lg hover:scale-105 transition-all text-xs sm:text-base md:text-xl px-5 sm:px-8 md:px-10 py-3.5 md:py-4 whitespace-normal break-words leading-tight border-2 border-emerald-400/40"
        >
          QUERO ACESSAR AGORA →
        </a>
      </div>
    </section>
  );
};
