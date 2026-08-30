import React from 'react';

const idealItems = [
  {
    icon: '🗂️',
    title: 'ORGANIZAR SEUS ESTUDOS DE ANATOMIA FACIAL',
    description: 'Tenha os principais conteúdos anatômicos reunidos em um único Atlas Visual.',
  },
  {
    icon: '🔎',
    title: 'LOCALIZAR RAPIDAMENTE UMA ESTRUTURA',
    description: 'Encontre músculos, ossos, vasos, nervos e regiões da face sem precisar procurar em vários materiais.',
  },
  {
    icon: '🧠',
    title: 'REVISAR ANATOMIA DE FORMA VISUAL',
    description: 'Associe cada estrutura à sua localização por meio de mapas anatômicos claros e organizados.',
  },
  {
    icon: '📚',
    title: 'FACILITAR A MEMORIZAÇÃO',
    description: 'Use a representação visual para reforçar o aprendizado e revisar os principais conteúdos com mais facilidade.',
  },
  {
    icon: '⏱️',
    title: 'ECONOMIZAR TEMPO NAS SUAS REVISÕES',
    description: 'Vá diretamente ao mapa que deseja estudar, sem precisar percorrer materiais extensos.',
  },
  {
    icon: '📱',
    title: 'TER UMA REFERÊNCIA SEMPRE À MÃO',
    description: 'Acesse seu Atlas pelo celular, tablet ou computador sempre que precisar estudar ou revisar.',
  },
];

export const IdealForSection: React.FC = () => {
  return (
    <section id="ideal-para-voce" className="py-14 px-4 bg-[#1A1715]">
      <div className="max-w-4xl mx-auto text-center mb-10">
        <p className="text-xs sm:text-sm font-bold tracking-[0.2em] text-[#C59B27] uppercase font-cinzel mb-2">
          PÚBLICO-ALVO
        </p>
        <h2 className="text-xl sm:text-2xl md:text-3xl font-extrabold uppercase text-[#FAF8F5]">
          Ideal para você que deseja:
        </h2>
      </div>

      <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-5">
        {idealItems.map((item, idx) => (
          <div
            key={idx}
            className="bg-[#FAF8F5] p-6 rounded-2xl shadow-md border border-[#C59B27]/30 hover:border-[#C59B27] transition-all flex gap-4 text-left"
          >
            <div className="shrink-0 text-3xl sm:text-4xl leading-none">{item.icon}</div>
            <div>
              <h3 className="font-bold uppercase text-[#1A1715] text-sm sm:text-base mb-1">
                {item.title}
              </h3>
              <p className="text-xs sm:text-sm text-[#4A423A] leading-relaxed">{item.description}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};
