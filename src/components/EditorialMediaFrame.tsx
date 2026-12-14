import { useState } from 'react';
import { MEDIA_REGISTRY, type MediaAssetSlot } from '../data/media';
import { useResolvedMedia } from '../hooks/useResolvedMedia';

export interface EditorialMediaFrameProps {
  readonly mediaKey: string;
  readonly variant?: 'feature' | 'portrait' | 'thumbnail' | 'gallery' | 'card';
  readonly surface?: 'light' | 'dark';
  readonly priority?: boolean;
  readonly aspectOverrideClass?: string;
  readonly className?: string;
  /** Usa a versão de 720px quando o frame é exibido pequeno (cards de ~300px). */
  readonly preferCard?: boolean;
}

export function EditorialMediaFrame({
  mediaKey,
  variant = 'feature',
  surface = 'light',
  priority = false,
  aspectOverrideClass,
  className = '',
  preferCard = false,
}: Readonly<EditorialMediaFrameProps>) {
  const slot: MediaAssetSlot | undefined = MEDIA_REGISTRY[mediaKey];
  const { src, hasError, markError } = useResolvedMedia(slot);
  const [cardVariantFailed, setCardVariantFailed] = useState(false);

  if (!slot) {
    return null;
  }

  const cardSrc = preferCard && !cardVariantFailed ? slot.srcCard : undefined;
  const displaySrc = cardSrc ?? src;
  const handleMediaError = () => {
    if (cardSrc && src) {
      setCardVariantFailed(true);
      return;
    }
    markError();
  };

  const showImage = Boolean(displaySrc) && !hasError;
  const isDark = surface === 'dark';
  const objectFitClass = slot.fit === 'contain' ? 'object-contain' : 'object-cover';

  if (variant === 'thumbnail') {
    return (
      <div
        className={`relative overflow-hidden shrink-0 w-[84px] h-[68px] lg:w-[116px] lg:h-[88px] rounded-[10px] border border-[#D6A27E]/50 bg-[#F3E1CE] ${className}`}
        data-expected-asset={slot.expectedPath}
      >
        {showImage ? (
          <>
            <img
              src={displaySrc!}
              alt={slot.alt}
              referrerPolicy="no-referrer"
              loading="lazy"
              style={{ objectPosition: slot.objectPosition || '50% 26%' }}
              onError={handleMediaError}
              className={`w-full h-full ${objectFitClass} transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04]`}
            />
            <span
              className="pointer-events-none absolute inset-0 rounded-[10px] ring-1 ring-inset ring-[#D6A27E]/25"
              aria-hidden="true"
            />
          </>
        ) : (
          <div className="w-full h-full flex items-center justify-center p-2 text-center bg-[#F3E1CE]/90">
            <span className="font-serif text-[12px] leading-[1.15] text-[#5C341F] line-clamp-2">
              {slot.editorialLabel}
            </span>
          </div>
        )}
      </div>
    );
  }

  if (variant === 'card') {
    const cardAspect = aspectOverrideClass || 'aspect-[16/11]';
    return (
      <div
        className={`relative w-full overflow-hidden ${cardAspect} ${
          isDark ? 'bg-[#5C341F]' : 'bg-[#F3E1CE]/75'
        } ${className}`}
        data-expected-asset={slot.expectedPath}
      >
        {showImage ? (
          <>
            <img
              src={displaySrc!}
              alt={slot.alt}
              referrerPolicy="no-referrer"
              loading={priority ? 'eager' : 'lazy'}
              style={{ objectPosition: slot.objectPosition || '50% 24%' }}
              onError={handleMediaError}
              className={`w-full h-full ${objectFitClass} transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03]`}
            />
            <span
              className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-[#D6A27E]/20"
              aria-hidden="true"
            />
          </>
        ) : (
          <div className="relative w-full h-full flex flex-col justify-between p-6 lg:p-8 surface-champagne-ambient">
            <span
              className="pointer-events-none absolute inset-3.5 rounded-[10px] border border-[#D6A27E]/40"
              aria-hidden="true"
            />
            <div className="relative flex items-center justify-between gap-4">
              <span className="eyebrow text-[#5C341F]">
                {slot.category === 'results'
                  ? 'Registro autorizado'
                  : 'Protocolo individualizado'}
              </span>
              <span className="w-8 h-px bg-[#D6A27E]/75" aria-hidden="true" />
            </div>

            <div className="relative my-auto py-4">
              <p className="font-serif font-medium text-[28px] lg:text-[32px] leading-[1.12] text-[#42261B]">
                {slot.editorialLabel}
              </p>
              <p className="mt-2.5 font-sans text-[13px] leading-[1.6] text-[#5C341F] max-w-[36ch]">
                {slot.slotNote}
              </p>
            </div>

            <div className="relative pt-3 border-t border-[#D6A27E]/40 flex items-center justify-between text-[11px] font-sans text-[#5C341F]">
              <span>Dra. Marcela Fontes</span>
              <span className="text-[#C47849] font-medium">Santa Cruz da Serra</span>
            </div>
          </div>
        )}
      </div>
    );
  }

  const frameAspect = aspectOverrideClass || slot.aspectClass;

  return (
    <figure className={`flex flex-col ${className}`} data-expected-asset={slot.expectedPath}>
      <div
        className={`relative w-full overflow-hidden rounded-[14px] ${frameAspect} ${
          isDark
            ? 'bg-[#5C341F] border border-[#D6A27E]/35 shadow-[0_20px_44px_-24px_rgba(66,38,27,0.35)]'
            : 'bg-[#F3E1CE]/80 border border-[#D6A27E]/55 shadow-[0_22px_46px_-24px_rgba(66,38,27,0.16)]'
        }`}
      >
        {showImage ? (
          <>
            <img
              src={displaySrc!}
              alt={slot.alt}
              referrerPolicy="no-referrer"
              loading={priority ? 'eager' : 'lazy'}
              style={{ objectPosition: slot.objectPosition || '50% 20%' }}
              onError={handleMediaError}
              className={`w-full h-full ${objectFitClass}`}
            />
            <span
              className="pointer-events-none absolute inset-0 rounded-[14px] ring-1 ring-inset ring-[#D6A27E]/25"
              aria-hidden="true"
            />
          </>
        ) : (
          <div className="relative w-full h-full flex flex-col justify-between p-6 lg:p-8">
            <span
              className="pointer-events-none absolute inset-3.5 rounded-[10px] border border-[#D6A27E]/35"
              aria-hidden="true"
            />

            <div className="relative flex items-center justify-between gap-4">
              <span className={`eyebrow ${isDark ? 'text-[#D6A27E]' : 'text-[#5C341F]'}`}>
                {slot.category === 'results'
                  ? 'Espaço reservado · Autorizado'
                  : 'Espaço editorial reservado'}
              </span>
              <span
                className={`w-6 h-px ${isDark ? 'bg-[#D6A27E]/50' : 'bg-[#D6A27E]/75'}`}
                aria-hidden="true"
              />
            </div>

            <div className="relative my-auto py-6">
              <p
                className={`font-serif text-[26px] lg:text-[30px] leading-[1.15] ${
                  isDark ? 'text-[#FAF4EC]' : 'text-[#42261B]'
                }`}
              >
                {slot.editorialLabel}
              </p>
              <p
                className={`mt-2.5 text-[13px] leading-[1.6] max-w-[36ch] ${
                  isDark ? 'text-[#FAF4EC]/80' : 'text-[#5C341F]'
                }`}
              >
                {slot.slotNote}
              </p>
            </div>

            <div
              className={`relative pt-4 border-t flex items-center justify-between text-[11px] ${
                isDark
                  ? 'border-[#D6A27E]/25 text-[#D6A27E]'
                  : 'border-[#D6A27E]/40 text-[#5C341F]'
              }`}
            >
              <span>Dra. Marcela Fontes</span>
              <span className={isDark ? 'text-[#FAF4EC]/80' : 'text-[#C47849]'}>
                Santa Cruz da Serra
              </span>
            </div>
          </div>
        )}
      </div>

      {slot.caption && showImage && (
        <figcaption className="mt-3 text-[12px] leading-[1.55] text-[#5C341F]">
          {slot.caption}
        </figcaption>
      )}
    </figure>
  );
}
