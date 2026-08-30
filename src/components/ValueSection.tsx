import React from 'react';

const valueItems = [
  {
    icon: '🧠',
    title: 'Anatomia de Forma Visual',
    description: 'Visualize músculos, ossos, vasos, nervos, camadas e tecidos diretamente na representação anatômica.',
  },
  {
    icon: '🎯',
    title: 'Localização das Estruturas',
    description: 'Identifique cada estrutura por meio de indicações visuais e referências diretamente conectadas ao mapa.',
  },
  {
    icon: '⚡',
    title: 'Consulta Rápida',
    description: 'Abra o mapa correspondente, localize a estrutura e revise as informações essenciais sem precisar procurar em vários materiais.',
  },
  {
    icon: '📚',
    title: 'Tudo em um Único Lugar',
    description: 'Pare de depender de informações espalhadas entre aulas, apostilas, livros, PDFs e anotações.',
  },
  {
    icon: '🔎',
    title: 'Facilita a Revisão',
    description: 'Use mapas visuais para revisar conteúdos de Anatomia Facial de maneira mais organizada e objetiva.',
  },
  {
    icon: '⏱️',
    title: 'Economiza Tempo de Estudo',
    description: 'Encontre rapidamente o conteúdo que deseja revisar sem precisar percorrer materiais extensos.',
  },
];

export const ValueSection: React.FC = () => {
  return (
    <section id="valor-protocolos" className="py-14 px-4 bg-[#F5F2EB]">
      <div className="max-w-4xl mx-auto text-center mb-10">
        <p className="text-xs sm:text-sm font-bold tracking-[0.2em] text-[#9A7316] uppercase font-cinzel mb-2">
          DIFERENCIAIS EXCLUSIVOS
        </p>
        <h2 className="text-xl sm:text-2xl md:text-3xl font-extrabold text-[#1A1715] leading-snug">
          O QUE TORNA O ATLAS VISUAL DE ANATOMIA PARA HARMONIZAÇÃO FACIAL TÃO VALIOSO?
        </h2>
      </div>

      <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-5">
        {valueItems.map((item, idx) => (
          <div
            key={idx}
            className="bg-white p-6 rounded-2xl shadow-sm border border-[#C59B27]/25 hover:border-[#C59B27] hover:shadow-md transition-all flex gap-4 text-left"
          >
            <div className="shrink-0 text-3xl sm:text-4xl leading-none">{item.icon}</div>
            <div>
              <h3 className="font-bold text-base sm:text-lg mb-1.5 text-[#1A1715]">{item.title}</h3>
              <p className="text-[#4A423A] text-sm leading-relaxed">{item.description}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};
