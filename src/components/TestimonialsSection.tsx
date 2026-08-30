import React, { useState, useEffect } from 'react';
import { Star, ArrowLeft, ArrowRight } from 'lucide-react';
import { Testimonial } from '../types';

const testimonials: Testimonial[] = [
  {
    id: 1,
    quote:
      'A organização por mapas facilita muito a revisão.\nConsigo visualizar a estrutura em vez de ficar procurando em livros.',
    author: 'Joaquim Leite',
    role: 'Estudante de Biomedicina',
    rating: 5,
  },
  {
    id: 2,
    quote:
      'Gostei principalmente da parte de vasos, nervos e camadas.\nO conteúdo visual ajuda bastante a memorizar a anatomia da face.',
    author: 'Thalyta Bezerra',
    role: 'Profissional de Harmonização Facial',
    rating: 5,
  },
  {
    id: 3,
    quote:
      'É muito mais prático para revisar antes de uma aula.\nAbro o mapa e encontro o que preciso rapidamente.',
    author: 'Rafael Braga',
    role: 'Estudante de Odontologia',
    rating: 5,
  },
];

export const TestimonialsSection: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev === testimonials.length - 1 ? 0 : prev + 1));
    }, 4000);

    return () => clearInterval(timer);
  }, []);

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev === 0 ? testimonials.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev === testimonials.length - 1 ? 0 : prev + 1));
  };

  return (
    <section id="depoimentos" className="py-14 sm:py-16 px-4 bg-[#F5F2EB] overflow-hidden">
      <div className="max-w-3xl mx-auto">
        <p className="text-xs sm:text-sm font-bold tracking-[0.2em] text-[#9A7316] uppercase font-cinzel text-center mb-1">
          AVALIAÇÕES REAIS
        </p>
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-center mb-3 text-[#1A1715]">
          O que nossos alunos dizem
        </h2>
        <p className="text-center text-[#4A423A] mb-8 sm:mb-10 max-w-xl mx-auto text-sm sm:text-base">
          Depoimentos de quem já estuda e consulta o Atlas Visual.
        </p>

        <div className="max-w-2xl mx-auto w-full">
          <div className="relative w-full overflow-hidden rounded-2xl sm:rounded-3xl">
            <div
              className="flex transition-transform duration-500 ease-out"
              style={{ transform: `translateX(-${currentIndex * 100}%)` }}
            >
              {testimonials.map((t) => (
                <div key={t.id} className="w-full min-w-full shrink-0 px-0.5 sm:px-2 box-border">
                  <div className="bg-white p-6 sm:p-8 md:p-10 rounded-2xl sm:rounded-3xl shadow-md text-center border border-[#C59B27]/30 flex flex-col justify-center min-h-[220px] sm:min-h-[240px]">
                    <div className="flex justify-center gap-1 mb-4 sm:mb-5 text-[#C59B27]">
                      {Array.from({ length: t.rating }).map((_, i) => (
                        <Star
                          key={i}
                          className="size-4 sm:size-5 fill-[#C59B27] stroke-[#C59B27]"
                          aria-hidden="true"
                        />
                      ))}
                    </div>

                    <p className="font-bold text-[#1A1715] text-sm sm:text-base md:text-lg mb-5 sm:mb-6 max-w-xl mx-auto leading-relaxed sm:leading-snug whitespace-pre-line break-words px-2">
                      “{t.quote}”
                    </p>
                    <div>
                      <p className="font-extrabold text-[#1A1715] text-base sm:text-lg">{t.author}</p>
                      <p className="text-[#6B6055] text-xs sm:text-sm font-medium">{t.role}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Carousel dots & navigation */}
          <div className="flex items-center justify-center gap-4 mt-6">
            <button
              id="testimonial-prev-btn"
              onClick={handlePrev}
              aria-label="Depoimento anterior"
              className="inline-flex items-center justify-center size-10 sm:size-12 rounded-full bg-white shadow-md text-[#1A1715] border border-[#C59B27]/30 hover:bg-[#FAF8F5] active:scale-95 transition-all cursor-pointer"
            >
              <ArrowLeft className="size-4 sm:size-5 text-[#1A1715]" aria-hidden="true" />
            </button>

            <div className="flex gap-2">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentIndex(index)}
                  aria-label={`Ir para depoimento ${index + 1}`}
                  className={`size-2.5 sm:size-3 rounded-full transition-all duration-300 cursor-pointer ${
                    currentIndex === index ? 'w-6 sm:w-8 bg-[#C59B27]' : 'bg-[#C59B27]/30 hover:bg-[#C59B27]/60'
                  }`}
                />
              ))}
            </div>

            <button
              id="testimonial-next-btn"
              onClick={handleNext}
              aria-label="Próximo depoimento"
              className="inline-flex items-center justify-center size-10 sm:size-12 rounded-full bg-white shadow-md text-[#1A1715] border border-[#C59B27]/30 hover:bg-[#FAF8F5] active:scale-95 transition-all cursor-pointer"
            >
              <ArrowRight className="size-4 sm:size-5 text-[#1A1715]" aria-hidden="true" />
            </button>
          </div>
        </div>

        <div className="mt-8 sm:mt-10 text-center px-2">
          <a
            id="cta-testimonials"
            href="#oferta"
            className="inline-block max-w-full bg-[#16a34a] hover:bg-[#15803d] text-white font-extrabold uppercase rounded-full shadow-lg hover:scale-105 transition-all text-sm sm:text-lg md:text-xl px-6 sm:px-10 md:px-12 py-3.5 sm:py-4 md:py-5 whitespace-normal break-words leading-tight border-2 border-emerald-400/40"
          >
            QUERO MEU ACESSO AGORA →
          </a>
        </div>
      </div>
    </section>
  );
};
