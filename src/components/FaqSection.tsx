import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { FaqItem } from '../types';

const faqList: FaqItem[] = [
  {
    id: 1,
    question: 'O que exatamente é o Atlas Visual de Anatomia para Harmonização Facial?',
    answer:
      'É um atlas digital de estudo e consulta composto por conteúdos visuais relacionados à anatomia facial aplicada à Harmonização Facial.',
  },
  {
    id: 2,
    question: 'Isso é um curso de Harmonização Facial?',
    answer:
      'Não. Ele funciona como material educacional de apoio ao estudo e à revisão, sem substituir uma formação profissional completa.',
  },
  {
    id: 3,
    question: 'Preciso ser profissional da saúde para comprar?',
    answer:
      'Não. O material pode ser utilizado por profissionais e estudantes interessados em estudar Anatomia Facial. A utilização profissional deve respeitar formação, habilitação e regulamentação aplicáveis.',
  },
  {
    id: 4,
    question: 'O Atlas traz informações sobre procedimentos?',
    answer:
      'O Atlas é focado principalmente em Anatomia Facial, apresentando estruturas, regiões, camadas, vasos, nervos e referências anatômicas relevantes. Ele não substitui treinamento prático ou protocolos profissionais.',
  },
  {
    id: 5,
    question: 'O conteúdo serve para qualquer área da Harmonização Facial?',
    answer:
      'O conteúdo é voltado ao estudo da Anatomia Facial relacionada à Harmonização Facial e pode servir como material complementar para diferentes profissionais e estudantes da área.',
  },
  {
    id: 6,
    question: 'Quanto tempo preciso para estudar o Atlas?',
    answer:
      'Você não precisa estudar todo o Atlas de uma vez. Consulte os conteúdos conforme sua necessidade e retorne aos anteriores sempre que quiser.',
  },
  {
    id: 7,
    question: 'Como recebo o produto?',
    answer:
      'O produto é digital. Após a confirmação do pagamento, você recebe as orientações de acesso conforme a plataforma utilizada.',
  },
  {
    id: 8,
    question: 'O acesso expira?',
    answer: 'Não. A proposta da oferta é oferecer acesso vitalício ao Atlas adquirido.',
  },
  {
    id: 9,
    question: 'Tenho suporte?',
    answer:
      'Você terá acesso aos canais de suporte informados na página de pagamento. O suporte é destinado a questões relacionadas ao acesso e ao produto.',
  },
  {
    id: 10,
    question: 'Posso pedir reembolso?',
    answer:
      'Sim. A oferta possui garantia de 7 dias, observadas as condições informadas no momento da compra.',
  },
];

export const FaqSection: React.FC = () => {
  const [openIds, setOpenIds] = useState<number[]>([]);

  const toggleItem = (id: number) => {
    setOpenIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  return (
    <section id="faq" className="py-14 px-4 bg-[#FAF8F5]">
      <p className="text-xs sm:text-sm font-bold tracking-[0.2em] text-[#9A7316] uppercase font-cinzel text-center mb-1">
        DÚVIDAS FREQUENTES
      </p>
      <h2 className="text-2xl md:text-3xl font-extrabold text-center mb-8 text-[#1A1715] font-cinzel">
        Perguntas Frequentes
      </h2>

      <div className="max-w-3xl mx-auto bg-white rounded-2xl p-5 sm:p-7 shadow-sm border border-[#C59B27]/30 space-y-2">
        {faqList.map((item) => {
          const isOpen = openIds.includes(item.id);
          return (
            <div key={item.id} className="border-b border-[#EBE6DC] last:border-0">
              <button
                type="button"
                onClick={() => toggleItem(item.id)}
                className="w-full text-left py-4 flex justify-between items-center gap-4 font-semibold text-[#1A1715] cursor-pointer list-none hover:text-[#9A7316] transition-colors text-sm sm:text-base"
                aria-expanded={isOpen}
              >
                <span>
                  {item.id}. {item.question}
                </span>
                <ChevronDown
                  className={`size-5 text-[#9A7316] transition-transform duration-200 shrink-0 ${
                    isOpen ? 'rotate-180 text-[#C59B27]' : ''
                  }`}
                  aria-hidden="true"
                />
              </button>

              {isOpen && (
                <div className="pb-4 text-xs sm:text-sm text-[#4A423A] leading-relaxed animate-in fade-in duration-200">
                  <p>{item.answer}</p>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
};
