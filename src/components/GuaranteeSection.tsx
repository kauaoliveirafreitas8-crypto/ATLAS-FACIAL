import React from 'react';

export const GuaranteeSection: React.FC = () => {
  return (
    <section id="garantia" className="py-14 px-4 bg-[#FAF8F5] text-center">
      <div className="max-w-2xl mx-auto">
        <img
          src="https://i.ibb.co/4gnz1J18/Garantia.webp"
          alt="Garantia 7 dias"
          loading="eager"
          decoding="async"
          className="w-36 sm:w-44 mx-auto mb-4 object-contain drop-shadow-md"
        />

        <p className="text-xs sm:text-sm font-bold tracking-[0.2em] text-[#9A7316] uppercase font-cinzel mb-1">
          RISCO ZERO PARA VOCÊ
        </p>
        <h2 className="text-2xl md:text-3xl font-extrabold mb-4 text-[#1A1715] uppercase font-cinzel">
          GARANTIA BLINDADA DE 7 DIAS
        </h2>

        <p className="text-[#3D3630] mb-3 leading-relaxed text-sm sm:text-base">
          Você tem 7 dias para acessar e conhecer o Atlas Visual de Anatomia para Harmonização Facial, explorar os mapas e verificar a organização do material.
        </p>

        <p className="text-[#3D3630] mb-4 leading-relaxed text-sm sm:text-base">
          Se dentro do prazo de garantia você entender que o material não corresponde ao que foi apresentado nesta página, poderá solicitar o reembolso conforme as condições da oferta.
        </p>

        <p className="font-bold text-[#1A1715] text-sm sm:text-base mb-4 tracking-wide">
          ✓ Sem burocracia ✓ Sem perguntas ✓ Todo o risco é nosso
        </p>

        <p className="text-[#6B6055] font-medium text-xs sm:text-sm">
          Você pode conhecer o Atlas antes de decidir se ele é o material certo para seus estudos.
        </p>
      </div>
    </section>
  );
};
