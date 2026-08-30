import React, { useMemo } from 'react';
import { Clock, ShieldCheck } from 'lucide-react';

export const HeaderBanner: React.FC = () => {
  // Format today's date (DD/MM/YYYY)
  const todayFormatted = useMemo(() => {
    const now = new Date();
    const day = String(now.getDate()).padStart(2, '0');
    const month = String(now.getMonth() + 1).padStart(2, '0');
    const year = now.getFullYear();
    return `${day}/${month}/${year}`;
  }, []);

  return (
    <header className="w-full">
      {/* Top urgency bar */}
      <div 
        id="top-urgency-bar"
        className="bg-[#1A1715] text-[#FBF4E2] text-center py-2.5 px-4 text-xs sm:text-sm md:text-base font-bold flex items-center justify-center gap-2 border-b border-[#C59B27]/40 tracking-wide"
      >
        <Clock className="size-4 shrink-0 text-[#E5C365]" aria-hidden="true" />
        <span>ÚLTIMA CHANCE — OFERTA TERMINA HOJE {todayFormatted}</span>
      </div>

      {/* Security badge */}
      <div className="flex justify-center mt-5 px-4">
        <span 
          id="security-badge"
          className="inline-flex items-center gap-2 bg-gradient-to-r from-[#1A1715] via-[#2D2620] to-[#1A1715] text-[#E5C365] border-2 border-[#C59B27] rounded-full px-5 sm:px-7 py-2 text-xs sm:text-sm md:text-base font-extrabold shadow-lg tracking-wider uppercase font-cinzel ring-2 ring-[#C59B27]/20 transition-all hover:scale-105"
        >
          <ShieldCheck className="size-4 sm:size-5 text-[#E5C365] shrink-0" aria-hidden="true" />
          <span>COMPRA 100% SEGURA E PROTEGIDA</span>
        </span>
      </div>
    </header>
  );
};
