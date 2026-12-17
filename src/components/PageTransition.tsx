import { useRef } from 'react';
import { useLocation } from 'react-router-dom';
import { gsap, useGSAP } from '../lib/gsap';

/**
 * Tela vazia de transição entre páginas: cobre o conteúdo por um instante
 * e dissolve para o texto/imagens surgirem suavemente, sem troca seca.
 */
export function PageTransition() {
  const { pathname } = useLocation();
  const overlayRef = useRef<HTMLDivElement>(null);
  const isFirstRender = useRef(true);

  useGSAP(
    () => {
      const overlay = overlayRef.current;
      if (!overlay) return;

      if (isFirstRender.current) {
        isFirstRender.current = false;
        gsap.set(overlay, { autoAlpha: 0 });
        return;
      }

      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        gsap.set(overlay, { autoAlpha: 0 });
        return;
      }

      gsap.set(overlay, { autoAlpha: 1 });
      const tween = gsap.to(overlay, {
        autoAlpha: 0,
        duration: 0.32,
        delay: 0.04,
        ease: 'power2.out',
      });

      return () => tween.kill();
    },
    { dependencies: [pathname], scope: overlayRef, revertOnUpdate: true },
  );

  return (
    <div
      ref={overlayRef}
      data-page-transition
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[60] bg-[#F3E1CE] opacity-0"
    />
  );
}
