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

      // Apenas transform: a hero nunca fica invisível (melhor LCP e leitura por agentes).
      timeline
        .from('[data-hero="media"]', {
          scale: 1.03,
          duration: 1.1,
          transformOrigin: '50% 60%',
        })
        .from('[data-hero="title"]', { y: 28, duration: 0.8 }, 0.05)
        .from('[data-hero="text"]', { y: 20, duration: 0.7 }, 0.2)
        .from('[data-hero="cta"]', { y: 16, duration: 0.65 }, 0.35)
        .from('[data-hero="meta"]', { y: 12, duration: 0.6 }, 0.5)
        .from('[data-hero="proof"]', { y: 10, duration: 0.55 }, 0.6);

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
