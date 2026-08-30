import React from 'react';

interface InfiniteCarouselProps {
  id?: string;
  images: Array<{ src: string; alt: string }>;
  duration?: number;
}

export const InfiniteCarousel: React.FC<InfiniteCarouselProps> = ({
  id,
  images,
  duration = 20,
}) => {
  // Duplicate images list for infinite seamless looping
  const repeatedImages = [...images, ...images];

  return (
    <section id={id} className="py-10 bg-white overflow-hidden">
      <div className="w-full overflow-hidden">
        <div
          className="flex gap-4 sm:gap-5 w-max items-center animate-scroll-x"
          style={{ animationDuration: `${duration}s` }}
        >
          {repeatedImages.map((img, idx) => (
            <img
              key={`${img.src}-${idx}`}
              src={img.src}
              alt={img.alt}
              loading="eager"
              decoding="async"
              referrerPolicy="no-referrer"
              className="h-[28rem] sm:h-[38rem] md:h-[52rem] w-[82vw] max-w-[20rem] sm:w-[24rem] sm:max-w-none md:w-[34rem] shrink-0 rounded-lg object-contain shadow-md"
            />
          ))}
        </div>
      </div>
    </section>
  );
};
