import React from 'react';
import { CircleCheck } from 'lucide-react';

export const StepByStepSection: React.FC = () => {
  return (
    <section id="como-funciona" className="py-16 px-4 bg-[#F5F2EB] text-center">
      <p className="text-xs sm:text-sm font-bold tracking-[0.2em] text-[#9A7316] uppercase font-cinzel mb-2">
        SIMPLES E DIRETO
      </p>
      <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold mb-3 text-[#1A1715]">
        Como funciona o acesso
        <br />
        (Passo a Passo)
      </h2>
      <p className="text-[#4A423A] mb-10 max-w-xl mx-auto text-sm sm:text-base">
        Acesse, baixe e consulte seus mapas sempre que precisar.
      </p>

      <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-5 text-left">
        {/* Step 1 */}
        <div className="bg-white p-7 rounded-2xl shadow-sm border border-[#C59B27]/30 hover:border-[#C59B27] transition-all">
          <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-[#1A1715] text-[#E5C365] text-xl font-black mb-5 shadow-xs border border-[#C59B27]/40 font-cinzel">
            1
          </div>
          <p className="font-extrabold text-[#1A1715] text-lg mb-1">Faça sua compra</p>
          <p className="text-[#4A423A] text-sm mb-2">Pagamento rápido, seguro e protegido.</p>
        </div>

        {/* Step 2 */}
        <div className="bg-white p-7 rounded-2xl shadow-sm border border-[#C59B27]/30 hover:border-[#C59B27] transition-all">
          <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-[#1A1715] text-[#E5C365] text-xl font-black mb-5 shadow-xs border border-[#C59B27]/40 font-cinzel">
            2
          </div>
          <p className="font-extrabold text-[#1A1715] text-lg mb-1">Receba seu acesso</p>
          <p className="text-[#4A423A] text-sm mb-2">Após a confirmação do pagamento, você receberá as instruções de acesso pelo seu e-mail.</p>
          <ul className="mt-3 space-y-2">
            <li className="flex items-start gap-2 font-medium text-[#1A1715] text-xs sm:text-sm">
              <CircleCheck className="size-4 text-[#16a34a] shrink-0 mt-0.5" aria-hidden="true" />
              <span>Atlas Visual de Anatomia para Harmonização Facial</span>
            </li>
            <li className="flex items-start gap-2 font-medium text-[#1A1715] text-xs sm:text-sm">
              <CircleCheck className="size-4 text-[#16a34a] shrink-0 mt-0.5" aria-hidden="true" />
              <span>Materiais complementares</span>
            </li>
            <li className="flex items-start gap-2 font-medium text-[#1A1715] text-xs sm:text-sm">
              <CircleCheck className="size-4 text-[#16a34a] shrink-0 mt-0.5" aria-hidden="true" />
              <span>Acesso liberado rapidamente</span>
            </li>
          </ul>
        </div>

        {/* Step 3 */}
        <div className="bg-white p-7 rounded-2xl shadow-sm border border-[#C59B27]/30 hover:border-[#C59B27] transition-all">
          <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-[#1A1715] text-[#E5C365] text-xl font-black mb-5 shadow-xs border border-[#C59B27]/40 font-cinzel">
            3
          </div>
          <p className="font-extrabold text-[#1A1715] text-lg mb-1">Baixe os materiais</p>
          <ul className="mt-3 space-y-2">
            <li className="flex items-start gap-2 font-medium text-[#1A1715] text-xs sm:text-sm">
              <CircleCheck className="size-4 text-[#16a34a] shrink-0 mt-0.5" aria-hidden="true" />
              <span>Atlas visual de anatomia para harmonização facial</span>
            </li>
            <li className="flex items-start gap-2 font-medium text-[#1A1715] text-xs sm:text-sm">
              <CircleCheck className="size-4 text-[#16a34a] shrink-0 mt-0.5" aria-hidden="true" />
              <span>4 bônus exclusivos inclusos</span>
            </li>
            <li className="flex items-start gap-2 font-medium text-[#1A1715] text-xs sm:text-sm">
              <CircleCheck className="size-4 text-[#16a34a] shrink-0 mt-0.5" aria-hidden="true" />
              <span>Tudo organizado para facilitar seus estudos</span>
            </li>
          </ul>
        </div>

        {/* Step 4 */}
        <div className="bg-white p-7 rounded-2xl shadow-sm border border-[#C59B27]/30 hover:border-[#C59B27] transition-all">
          <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-[#1A1715] text-[#E5C365] text-xl font-black mb-5 shadow-xs border border-[#C59B27]/40 font-cinzel">
            4
          </div>
          <p className="font-extrabold text-[#1A1715] text-lg mb-1">Consulte e utilize</p>
          <ul className="mt-3 space-y-2">
            <li className="flex items-start gap-2 font-medium text-[#1A1715] text-xs sm:text-sm">
              <CircleCheck className="size-4 text-[#16a34a] shrink-0 mt-0.5" aria-hidden="true" />
              <span>Escolha o módulo ou região</span>
            </li>
            <li className="flex items-start gap-2 font-medium text-[#1A1715] text-xs sm:text-sm">
              <CircleCheck className="size-4 text-[#16a34a] shrink-0 mt-0.5" aria-hidden="true" />
              <span>Abra o mapa correspondente</span>
            </li>
            <li className="flex items-start gap-2 font-medium text-[#1A1715] text-xs sm:text-sm">
              <CircleCheck className="size-4 text-[#16a34a] shrink-0 mt-0.5" aria-hidden="true" />
              <span>Visualize e revise o conteúdo</span>
            </li>
            <li className="flex items-start gap-2 font-medium text-[#1A1715] text-xs sm:text-sm">
              <CircleCheck className="size-4 text-[#16a34a] shrink-0 mt-0.5" aria-hidden="true" />
              <span>Consulte pelo celular, tablet ou computador</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="mt-10">
        <a
          id="cta-step-by-step"
          href="#oferta"
          className="inline-block max-w-full bg-[#16a34a] hover:bg-[#15803d] text-white font-extrabold uppercase rounded-full shadow-lg hover:scale-105 transition-all text-sm sm:text-lg md:text-xl px-6 sm:px-10 md:px-12 py-3.5 sm:py-4 md:py-5 whitespace-normal break-words leading-tight border-2 border-emerald-400/40"
        >
          QUERO MEU ACESSO AGORA →
        </a>
      </div>
    </section>
  );
};
