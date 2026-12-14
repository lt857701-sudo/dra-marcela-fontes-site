import { useEffect, useState } from 'react';

export function useScrollElevated(threshold = 12): boolean {
  const [isElevated, setIsElevated] = useState(false);

  useEffect(() => {
    let frame = 0;

    const update = () => {
      frame = 0;
      setIsElevated(window.scrollY > threshold);
    };

    const handleScroll = () => {
      if (frame) return;
      frame = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', handleScroll, { passive: true });

    return () => {
      if (frame) window.cancelAnimationFrame(frame);
      window.removeEventListener('scroll', handleScroll);
    };
  }, [threshold]);

  return isElevated;
}
