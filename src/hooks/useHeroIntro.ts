import { useRef } from 'react';
import { gsap, useGSAP } from '../lib/gsap';

/**
 * Entrada suave dos textos da hero a cada carregamento da página.
 * Mesma coreografia e tempos usados no projeto de referência:
 * mídia 1.8s, título 1.2s, texto 1.05s, CTA 1s, meta 0.9s e prova social 0.8s.
 * Anima apenas transform/opacity e respeita prefers-reduced-motion.
 */
export function useHeroIntro<T extends HTMLElement = HTMLElement>() {
  const scope = useRef<T>(null);

  useGSAP(
    () => {
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

      const timeline = gsap.timeline({ paused: true, defaults: { ease: 'power2.out' } });

      timeline
        .from('[data-hero="media"]', {
          autoAlpha: 0,
          scale: 1.06,
          duration: 1.8,
          transformOrigin: '50% 60%',
        })
        .from('[data-hero="title"]', { autoAlpha: 0, y: 44, duration: 1.2 }, 0.1)
        .from('[data-hero="text"]', { autoAlpha: 0, y: 28, duration: 1.05 }, 0.4)
        .from('[data-hero="cta"]', { autoAlpha: 0, y: 24, duration: 1 }, 0.7)
        .from('[data-hero="meta"]', { autoAlpha: 0, y: 16, duration: 0.9 }, 1.0)
        .from('[data-hero="proof"]', { autoAlpha: 0, y: 14, duration: 0.8 }, 1.2);

      const start = () => timeline.play();

      if (document.documentElement.dataset.preloader === 'done') {
        start();
        return () => timeline.kill();
      }

      const fallback = window.setTimeout(start, 1800);
      const handlePreloaderFinished = () => {
        window.clearTimeout(fallback);
        start();
      };

      window.addEventListener('dmf:preloader-finished', handlePreloaderFinished, { once: true });

      return () => {
        window.clearTimeout(fallback);
        window.removeEventListener('dmf:preloader-finished', handlePreloaderFinished);
        timeline.kill();
      };
    },
    { scope },
  );

  return scope;
}
