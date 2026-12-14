import { type ReactNode, useRef } from 'react';
import { gsap, useGSAP } from '../lib/gsap';

export interface ScrollRevealProps {
  readonly children: ReactNode;
  readonly className?: string;
}

export function ScrollReveal({ children, className = '' }: Readonly<ScrollRevealProps>) {
  const containerRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const target = containerRef.current;
      if (!target) return;

      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.to(target, {
          y: 0,
          autoAlpha: 1,
          duration: 0.4,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: target,
            start: 'top 90%',
            once: true,
            invalidateOnRefresh: true,
          },
        });
      });

      return () => mm.revert();
    },
    { scope: containerRef },
  );

  return (
    <div ref={containerRef} data-scroll-reveal className={className}>
      {children}
    </div>
  );
}
