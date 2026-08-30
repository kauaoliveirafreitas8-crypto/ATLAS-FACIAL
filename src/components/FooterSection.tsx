import React from 'react';

export const FooterSection: React.FC = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer id="footer" className="py-12 px-4 bg-[#12100E] text-center text-xs text-[#FAF8F5]/70 w-full border-t border-[#C59B27]/20">
      <div className="max-w-3xl mx-auto space-y-2.5">
        <p className="text-sm font-bold text-[#E5C365] font-cinzel">
          Atlas Visual de Anatomia Facial para Harmonização Facial
        </p>
        <p>Copyright © {currentYear} | Todos os direitos reservados.</p>
        <p className="text-[#FAF8F5]/60">Este site não é afiliado ao Facebook™, Instagram™, Google™ ou qualquer outra plataforma mencionada.</p>
        <p className="text-[#FAF8F5]/60">
          Todos os direitos sobre a obra “Atlas Visual de Anatomia para Harmonização Facial” são reservados ao respectivo produto, nos termos da Lei nº 9.610/98 (Lei de Direitos Autorais).
        </p>
        <p className="text-[#FAF8F5]/60">
          A reprodução não autorizada desta publicação, no todo ou em parte, por quaisquer meios, constitui violação dos direitos autorais, sujeitando os infratores às sanções civis e criminais previstas na legislação aplicável.
        </p>
        <div className="pt-4 border-t border-[#C59B27]/20 mt-4">
          <div className="bg-[#1A1715] border border-[#C59B27]/40 rounded-xl p-4 text-left sm:text-center space-y-1.5 shadow-sm">
            <p className="font-bold text-[#E5C365] text-xs sm:text-sm tracking-wide uppercase flex items-center justify-center gap-1.5 font-cinzel">
              <span>⚠️</span> Aviso importante
            </p>
            <p className="text-[#FAF8F5]/90 text-xs sm:text-sm leading-relaxed font-normal">
              O Atlas Visual de Anatomia para Harmonização Facial possui finalidade exclusivamente educacional e complementar. Não substitui cursos, formação profissional, treinamento prático, supervisão, protocolos clínicos, habilitação legal ou orientação dos respectivos conselhos profissionais.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};
