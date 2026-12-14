import { useEffect, useState } from 'react';
import type { MediaAssetSlot } from '../data/media';

export interface ResolvedMediaState {
  readonly src: string | null;
  readonly hasError: boolean;
  readonly markError: () => void;
}

export function useResolvedMedia(slot: MediaAssetSlot | undefined): ResolvedMediaState {
  const [resolvedSrc, setResolvedSrc] = useState<string | null>(slot?.src ?? null);
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    setResolvedSrc(slot?.src ?? null);
    setHasError(false);
  }, [slot]);

  return {
    src: resolvedSrc,
    hasError,
    markError: () => setHasError(true),
  };
}
