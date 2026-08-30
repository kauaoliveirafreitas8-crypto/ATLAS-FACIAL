/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { HeaderBanner } from './components/HeaderBanner';
import { HeroSection } from './components/HeroSection';
import { ConditionsSection } from './components/ConditionsSection';
import { InfiniteCarousel } from './components/InfiniteCarousel';
import { ValueSection } from './components/ValueSection';
import { PainSolutionSection } from './components/PainSolutionSection';
import { IdealForSection } from './components/IdealForSection';
import { WhatYouGetSection } from './components/WhatYouGetSection';
import { BonusSection } from './components/BonusSection';
import { PricingSection } from './components/PricingSection';
import { TestimonialsSection } from './components/TestimonialsSection';
import { GuaranteeSection } from './components/GuaranteeSection';
import { StepByStepSection } from './components/StepByStepSection';
import { FaqSection } from './components/FaqSection';
import { FooterSection } from './components/FooterSection';
import { Images } from './assets/images';

const consultationImages = [
  { src: 'https://i.ibb.co/ZR8YvC2d/img1.webp', alt: 'Atlas Visual de Anatomia Facial - Imagem 1' },
  { src: 'https://i.ibb.co/XxVDn0x4/img2.webp', alt: 'Atlas Visual de Anatomia Facial - Imagem 2' },
  { src: 'https://i.ibb.co/rfkD1tMR/img3.webp', alt: 'Atlas Visual de Anatomia Facial - Imagem 3' },
  { src: 'https://i.ibb.co/9m077M2B/img4.webp', alt: 'Atlas Visual de Anatomia Facial - Imagem 4' },
  { src: 'https://i.ibb.co/DPj1hFXX/img5.webp', alt: 'Atlas Visual de Anatomia Facial - Imagem 5' },
  { src: 'https://i.ibb.co/k2w1YBtT/img6.webp', alt: 'Atlas Visual de Anatomia Facial - Imagem 6' },
  { src: 'https://i.ibb.co/tTsBD6qW/img7.webp', alt: 'Atlas Visual de Anatomia Facial - Imagem 7' },
];

const protocolScrollImages = [
  { src: 'https://i.ibb.co/9xwGjGT/09.webp', alt: 'Atlas Visual de Anatomia Facial - Amostra 09' },
  { src: 'https://i.ibb.co/Tqv74L01/04.webp', alt: 'Atlas Visual de Anatomia Facial - Amostra 04' },
  { src: 'https://i.ibb.co/ccqM05Vp/12.webp', alt: 'Atlas Visual de Anatomia Facial - Amostra 12' },
  { src: 'https://i.ibb.co/Kx106dW5/02.webp', alt: 'Atlas Visual de Anatomia Facial - Amostra 02' },
  { src: 'https://i.ibb.co/qLcnrxXM/07.webp', alt: 'Atlas Visual de Anatomia Facial - Amostra 07' },
  { src: 'https://i.ibb.co/Wp7MgxQ7/01.webp', alt: 'Atlas Visual de Anatomia Facial - Amostra 01' },
  { src: 'https://i.ibb.co/HLsdpY5Q/08.webp', alt: 'Atlas Visual de Anatomia Facial - Amostra 08' },
  { src: 'https://i.ibb.co/zTBthjry/03.webp', alt: 'Atlas Visual de Anatomia Facial - Amostra 03' },
  { src: 'https://i.ibb.co/Jw7YqjNn/11.webp', alt: 'Atlas Visual de Anatomia Facial - Amostra 11' },
  { src: 'https://i.ibb.co/twyyCyDB/06.webp', alt: 'Atlas Visual de Anatomia Facial - Amostra 06' },
  { src: 'https://i.ibb.co/93sxcVQL/10.webp', alt: 'Atlas Visual de Anatomia Facial - Amostra 10' },
  { src: 'https://i.ibb.co/Z6zNpfbg/05.webp', alt: 'Atlas Visual de Anatomia Facial - Amostra 05' },
];

export default function App() {
  return (
    <div className="min-h-screen bg-white text-brand-dark font-sans overflow-x-hidden selection:bg-brand-gold selection:text-brand-dark">
      {/* 1. Urgent Top Header & Security Badge */}
      <HeaderBanner />

      {/* 2. Hero Headline, Subtitle, Mockup & Primary CTA */}
      <HeroSection />

      {/* 3. Conditions & Practical Cases Section */}
      <ConditionsSection />

      {/* 4. Consultation Images Carousel */}
      <InfiniteCarousel id="carrossel-atendimentos" images={consultationImages} duration={20} />

      {/* 5. Value Proposition (6 blocks) */}
      <ValueSection />

      {/* 6. Pain Point & Organization Solution CTA Box */}
      <PainSolutionSection />

      {/* 7. Protocols Preview Carousel */}
      <InfiniteCarousel id="carrossel-protocolos-preview" images={protocolScrollImages} duration={20} />

      {/* 8. Ideal For Section (6 target blocks) */}
      <IdealForSection />

      {/* 9. Everything You Receive (Dark & Gold box) */}
      <WhatYouGetSection />

      {/* 10. 4 Exclusive Bonuses */}
      <BonusSection />

      {/* 11. Pricing Section (Basic & Complete with Payt links) */}
      <PricingSection />

      {/* 12. Student Testimonials Carousel */}
      <TestimonialsSection />

      {/* 13. 7-Day Guarantee */}
      <GuaranteeSection />

      {/* 14. Step by Step Access (1, 2, 3, 4) */}
      <StepByStepSection />

      {/* 15. FAQ Accordion (10 questions) */}
      <FaqSection />

      {/* 16. Legal Footer */}
      <FooterSection />
    </div>
  );
}
