'use client';

import React from 'react';
import { cn } from '@/lib/utils';

export interface CarouselImage {
  src: string;
  alt?: string;
}

export interface CylinderCarouselProps extends React.HTMLAttributes<HTMLDivElement> {
  images: CarouselImage[];
  containerClassName?: string;
  cardClassName?: string;
  animationDuration?: number;
  cardWidth?: number;
}

export const CylinderCarousel = React.forwardRef<HTMLDivElement, CylinderCarouselProps>(
  ({ images, className, containerClassName, cardClassName, animationDuration = 32, cardWidth = 210, ...props }, ref) => {
    const customStyle = {
      '--n': images.length,
      '--w': `${cardWidth}px`,
      '--ba': 'calc(1turn / var(--n))',
      '--anim-dur': `${animationDuration}s`,
    } as React.CSSProperties;

    return (
      <div
        ref={ref}
        className={cn('grid min-h-[420px] w-full place-items-center overflow-hidden sm:min-h-[520px]', className)}
        style={{
          perspective: '35em',
          maskImage: 'linear-gradient(90deg, transparent, #000 12% 88%, transparent)',
          WebkitMaskImage: 'linear-gradient(90deg, transparent, #000 12% 88%, transparent)',
        }}
        {...props}
      >
        <div className={cn('grid place-items-center [transform-style:preserve-3d]', containerClassName)} style={{ ...customStyle, animation: 'ry var(--anim-dur) linear infinite' }}>
          {images.map((image, index) => (
            <img
              key={image.src}
              src={image.src}
              alt={image.alt || `Skill image ${index + 1}`}
              className={cn('[grid-area:1/1] rounded-2xl border border-white/20 bg-black/30 object-contain p-3 shadow-[0_0_35px_rgba(34,211,238,0.18)] [backface-visibility:hidden]', cardClassName)}
              style={{
                width: 'var(--w)',
                aspectRatio: '7/10',
                '--i': index,
                transform: 'rotateY(calc(var(--i) * var(--ba))) translateZ(calc(-1 * (0.5 * var(--w) + 0.5em) / tan(0.5 * var(--ba))))',
              } as React.CSSProperties}
            />
          ))}
        </div>
      </div>
    );
  },
);

CylinderCarousel.displayName = 'CylinderCarousel';
