'use client';

import { AnimatePresence, motion } from 'framer-motion';
import React, { useState } from 'react';
import { cn } from '@/lib/utils';
import { FaDiscord, FaEnvelope, FaFacebook, FaGithub, FaInstagram, FaLinkedin, FaTwitter } from 'react-icons/fa';

export interface SocialItem {
  letter: string;
  icon: React.ReactNode;
  label: string;
  href?: string;
  onClick?: () => void;
}

interface SocialFlipButtonProps {
  items?: SocialItem[];
  className?: string;
}

const defaultItems: SocialItem[] = [
  { letter: 'C', icon: <FaGithub />, label: 'GitHub', href: 'https://github.com/Ninjaboy249/' },
  { letter: 'O', icon: <FaTwitter />, label: 'Twitter', href: '#' },
  { letter: 'N', icon: <FaLinkedin />, label: 'LinkedIn', href: 'https://www.linkedin.com/in/shivam-roy-6814953b7/' },
  { letter: 'T', icon: <FaInstagram />, label: 'Instagram', href: '#' },
  { letter: 'A', icon: <FaFacebook />, label: 'Facebook', href: '#' },
  { letter: 'C', icon: <FaEnvelope />, label: 'Email', href: 'mailto:royshivamninja@gmail.com' },
  { letter: 'T', icon: <FaDiscord />, label: 'Discord', href: '#' },
];

function SocialFlipNode({ item, index, isHovered, tooltipIndex, setTooltipIndex }: {
  item: SocialItem;
  index: number;
  isHovered: boolean;
  tooltipIndex: number | null;
  setTooltipIndex: (value: number | null) => void;
}) {
  const Wrapper = item.href ? 'a' : 'button';
  const wrapperProps = item.href
    ? { href: item.href, target: '_blank', rel: 'noopener noreferrer' }
    : { type: 'button' as const, onClick: item.onClick };

  return (
    <Wrapper
      {...wrapperProps}
      aria-label={item.label}
      className="relative h-11 w-11 cursor-pointer sm:h-14 sm:w-14"
      style={{ perspective: '1000px' }}
      onMouseEnter={() => setTooltipIndex(index)}
      onMouseLeave={() => setTooltipIndex(null)}
      onFocus={() => setTooltipIndex(index)}
      onBlur={() => setTooltipIndex(null)}
    >
      <AnimatePresence>
        {isHovered && tooltipIndex === index && (
          <motion.span initial={{ opacity: 0, y: 8, x: '-50%' }} animate={{ opacity: 1, y: -52, x: '-50%' }} exit={{ opacity: 0, y: 8, x: '-50%' }} className="absolute left-1/2 z-50 whitespace-nowrap rounded-lg border border-cyan-300/25 bg-black/80 px-3 py-1.5 text-xs font-semibold text-white backdrop-blur-md">
            {item.label}
          </motion.span>
        )}
      </AnimatePresence>
      <motion.span className="relative block h-full w-full" initial={false} animate={{ rotateY: isHovered ? 180 : 0 }} transition={{ duration: 0.8, type: 'spring', stiffness: 120, damping: 15, delay: index * 0.08 }} style={{ transformStyle: 'preserve-3d' }}>
        <span className="absolute inset-0 flex items-center justify-center rounded-xl border border-white/25 bg-white/10 text-lg font-bold text-white shadow-[0_0_24px_rgba(34,211,238,0.12)] backdrop-blur-sm" style={{ backfaceVisibility: 'hidden' }}>{item.letter}</span>
        <span className="absolute inset-0 flex items-center justify-center rounded-xl border border-cyan-300/40 bg-cyan-300/15 text-xl text-cyan-100 backdrop-blur-sm" style={{ backfaceVisibility: 'hidden', transform: 'rotateY(180deg)' }}>{item.icon}</span>
      </motion.span>
    </Wrapper>
  );
}

export default function SocialFlipButton({ items = defaultItems, className }: SocialFlipButtonProps) {
  const [isHovered, setIsHovered] = useState(false);
  const [tooltipIndex, setTooltipIndex] = useState<number | null>(null);

  return (
    <div className={cn('flex items-center justify-center', className)}>
      <div className="relative flex flex-wrap items-center justify-center gap-2 rounded-2xl border border-white/15 bg-white/[0.04] p-4 backdrop-blur-sm sm:gap-3 sm:p-5" onMouseEnter={() => setIsHovered(true)} onMouseLeave={() => { setIsHovered(false); setTooltipIndex(null); }}>
        <div className="pointer-events-none absolute -inset-px overflow-hidden rounded-2xl">
          <motion.div className="absolute left-0 top-0 h-px w-full bg-gradient-to-r from-transparent via-cyan-200/80 to-transparent" animate={{ x: ['-100%', '100%'] }} transition={{ duration: 2.5, repeat: Infinity, ease: 'linear' }} />
          <motion.div className="absolute bottom-0 left-0 h-px w-full bg-gradient-to-r from-transparent via-fuchsia-300/70 to-transparent" animate={{ x: ['100%', '-100%'] }} transition={{ duration: 2.5, repeat: Infinity, ease: 'linear' }} />
        </div>
        {items.map((item, index) => <SocialFlipNode key={`${item.label}-${index}`} item={item} index={index} isHovered={isHovered} tooltipIndex={tooltipIndex} setTooltipIndex={setTooltipIndex} />)}
      </div>
    </div>
  );
}
