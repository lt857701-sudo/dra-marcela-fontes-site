import { ArrowRight, ChevronLeftIcon, ChevronRightIcon } from 'lucide-react';
import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import type { Swiper as SwiperInstance } from 'swiper';
import { Autoplay, EffectCoverflow, Navigation, Pagination } from 'swiper/modules';
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import 'swiper/css/effect-coverflow';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import { MEDIA_REGISTRY } from '../../data/media';
import { useResolvedMedia } from '../../hooks/useResolvedMedia';
import { gsap, useGSAP } from '../../lib/gsap';
import { cn } from '../../lib/utils';

export interface CoverflowSlideItem {
  readonly id: string;
  readonly mediaKey?: string;
  readonly src?: string;
  readonly alt: string;
  readonly objectPosition?: string;
  readonly eyebrow?: string;
  readonly title?: string;
  readonly description?: string;
  readonly href?: string;
  readonly tone?: 'offwhite' | 'champagne' | 'chocolate';
}

export interface Carousel003Props {
  readonly images?: readonly { readonly src: string; readonly alt: string }[];
  readonly slides?: readonly CoverflowSlideItem[];
  readonly className?: string;
  readonly showPagination?: boolean;
  readonly showNavigation?: boolean;
  readonly loop?: boolean;
  readonly autoplay?: boolean;
  readonly spaceBetween?: number;
  readonly headingLevel?: 2 | 3;
}

const DEFAULT_RESULT_SLIDES: readonly CoverflowSlideItem[] = [
  {
    id: 'result-01',
    mediaKey: 'resultFeatured',
    alt: 'Comparativo antes e depois de contorno de mandíbula e mento',
    eyebrow: 'Registro clínico',
    title: 'Contorno de mandíbula e mento',
    description:
      'Planejamento individualizado para definir o contorno inferior da face e valorizar o perfil.',
    href: '/procedimentos/full-face/',
    tone: 'champagne',
  },
  {
    id: 'protocol-botox',
    mediaKey: 'proc-botox',
    alt: 'Comparativo antes e depois de aplicação de Botox',
    eyebrow: 'Critério técnico · Toxina',
    title: 'Avaliação de dinâmica facial',
    description:
      'Definição de pontos e unidades conforme força muscular, simetria e objetivo clínico.',
    href: '/procedimentos/botox/',
    tone: 'offwhite',
  },
  {
    id: 'result-02',
    mediaKey: 'resultSecondaryA',
    alt: 'Comparativo antes e depois de equilíbrio de volume e contorno facial',
    eyebrow: 'Registro clínico',
    title: 'Equilíbrio de volume e contorno',
    description:
      'Sustentação gradual respeitando proporções anatômicas, iluminação e perfil de cada paciente.',
    href: '/procedimentos/full-face/',
    tone: 'chocolate',
  },
  {
    id: 'protocol-full-face',
    mediaKey: 'proc-full-face',
    alt: 'Avaliação facial para planejamento de Full Face',
    eyebrow: 'Planejamento · Full Face',
    title: 'Planejamento global do rosto',
    description:
      'Análise de proporções, contorno e expressão para um plano individualizado.',
    href: '/procedimentos/full-face/',
    tone: 'offwhite',
  },
  {
    id: 'result-03',
    mediaKey: 'resultSecondaryB',
    alt: 'Comparativo antes e depois de qualidade de pele e colágeno',
    eyebrow: 'Registro clínico',
    title: 'Qualidade de pele e colágeno',
    description:
      'Acompanhamento progressivo da firmeza e densidade dérmica ao longo das sessões indicadas.',
    href: '/procedimentos/bioestimuladores-de-colageno/',
    tone: 'offwhite',
  },
  {
    id: 'protocol-acompanhamento',
    mediaKey: 'doctorAboutPage',
    alt: 'Dra. Marcela Fontes analisando protocolos em consultório em Santa Cruz da Serra',
    eyebrow: 'Acompanhamento · Retorno',
    title: 'Revisão e cuidado pós-procedimento',
    description:
      'Cada etapa inclui orientações claras e retorno programado para acompanhar a evolução.',
    href: '/quem-somos/',
    tone: 'offwhite',
  },
  {
    id: 'protocol-avaliacao',
    mediaKey: 'doctorClinicalPortrait',
    alt: 'Dra. Marcela Fontes em retrato clínico de avaliação individualizada',
    eyebrow: 'Etapa inicial · Escuta',
    title: 'Avaliação facial e corporal individual',
    description:
      'Indicação somente após análise presencial das características e objetivos de cada paciente.',
    href: '/quem-somos/',
    tone: 'offwhite',
  },
  {
    id: 'protocol-rinomodelacao',
    mediaKey: 'proc-rinomodelacao',
    alt: 'Protocolo de rinomodelação não cirúrgica',
    eyebrow: 'Harmonia · Perfil nasal',
    title: 'Rinomodelação com critério clínico',
    description:
      'Ajustes sutis de contorno e ângulos respeitando a anatomia e segurança do procedimento.',
    href: '/procedimentos/rinomodelacao/',
    tone: 'champagne',
  },
  {
    id: 'protocol-laser',
    mediaKey: 'proc-depilacao-laser',
    alt: 'Comparativo antes e depois de depilação a laser',
    eyebrow: 'Tecnologia · Laser',
    title: 'Depilação a laser por fototipo',
    description:
      'Sessões planejadas para conforto e redução progressiva dos pelos em áreas faciais e corporais.',
    href: '/procedimentos/depilacao-a-laser/',
    tone: 'chocolate',
  },
];

function CoverflowSlideCard({
  slide,
  headingLevel = 3,
  deferred = false,
}: Readonly<{ slide: CoverflowSlideItem; headingLevel?: 2 | 3; deferred?: boolean }>) {
  const Heading = headingLevel === 2 ? 'h2' : 'h3';
  const slot = slide.mediaKey ? MEDIA_REGISTRY[slide.mediaKey] : undefined;
  const { src: resolvedSrc, hasError, markError } = useResolvedMedia(slot);
  const optimizedSrc = slot?.srcCard ?? null;
  const fallbackSrc = hasError ? null : resolvedSrc;
  const imageSrc = slide.src || optimizedSrc || fallbackSrc;
  const isChocolate = slide.tone === 'chocolate';
  const isChampagne = slide.tone === 'champagne';

  if (imageSrc) {
    const hasCaption = Boolean(slide.eyebrow || slide.title || slide.href);
    return (
      <div className="flex w-full h-full flex-col bg-[#F3E1CE] rounded-[16px] overflow-hidden border border-[#D6A27E]/45 select-none cursor-pointer">
        <div className={cn('relative min-h-0 bg-[#42261B]', hasCaption ? 'flex-1' : 'h-full')}>
          {deferred ? (
            <div className="h-full w-full bg-[#42261B]" aria-hidden="true" />
          ) : (
            <img
              src={imageSrc}
              alt={slide.alt || slot?.alt || 'Procedimento Dra. Marcela Fontes'}
              referrerPolicy="no-referrer"
              decoding="async"
              style={{ objectPosition: slide.objectPosition || slot?.objectPosition || '50% 22%' }}
              onError={(event) => {
                const img = event.currentTarget;
                if (optimizedSrc && fallbackSrc && img.getAttribute('src') !== fallbackSrc) {
                  img.src = fallbackSrc;
                  return;
                }
                markError();
              }}
              className="w-full h-full object-cover"
            />
          )}
          <span
            className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-[#D6A27E]/25"
            aria-hidden="true"
          />
        </div>

        {hasCaption && (
          <div className="relative shrink-0 bg-[#F3E1CE] border-t border-[#D6A27E]/45 px-5 py-4 text-[#42261B]">
            {slide.eyebrow && (
              <p className="eyebrow text-[#5C341F]">{slide.eyebrow}</p>
            )}
            {slide.title && (
              <Heading className="mt-1 font-serif font-medium text-[19px] md:text-[20px] leading-[1.15] text-[#42261B]">
                {slide.title}
              </Heading>
            )}
            {slide.href && (
              <Link
                to={slide.href}
                aria-label={slide.title ? `Ver protocolo: ${slide.title}` : 'Ver protocolo'}
                className="mt-2 inline-flex items-center gap-1.5 py-0.5 font-sans font-medium text-[12px] text-[#5C341F] hover:text-[#42261B] underline-offset-4 hover:underline"
              >
                <span>Ver protocolo</span>
                <ArrowRight className="w-3.5 h-3.5 text-[#D6A27E]" aria-hidden="true" />
              </Link>
            )}
          </div>
        )}
      </div>
    );
  }

  return (
    <div
      className={cn(
        'relative w-full h-full rounded-[16px] p-6 md:p-7 flex flex-col justify-between select-none cursor-pointer overflow-hidden',
        isChocolate
          ? 'surface-cream-deep-ambient text-[#42261B] border border-[#D6A27E]/75'
          : isChampagne
            ? 'surface-champagne-ambient text-[#42261B] border border-[#D6A27E]/75'
            : 'bg-[#FAF4EC] text-[#42261B] border border-[#D6A27E]/70',
      )}
    >
      <span
        className="pointer-events-none absolute inset-3 rounded-[11px] border border-[#D6A27E]/45"
        aria-hidden="true"
      />

      <div className="relative flex items-center justify-between gap-3">
        <span className="eyebrow text-[#5C341F]">
          {slide.eyebrow || slot?.editorialLabel || 'Registro autorizado'}
        </span>
        <span className="w-7 h-px bg-[#D6A27E]/80" aria-hidden="true" />
      </div>

      <div className="relative my-auto py-4">
        <Heading className="font-serif font-medium text-[26px] md:text-[28px] leading-[1.12] text-[#42261B]">
          {slide.title || slot?.editorialLabel}
        </Heading>
        <p className="mt-3 font-sans text-[13px] md:text-[14px] leading-[1.6] text-[#5C341F]">
          {slide.description || slot?.caption || slot?.slotNote}
        </p>
        <p className="mt-4 pt-3 border-t border-[#D6A27E]/45 font-sans text-[11px] leading-[1.5] text-[#5C341F]/90">
          Espaço reservado para comparativo autorizado sem filtros ou edições.
        </p>
      </div>

      <div className="relative flex items-center justify-between gap-3 pt-3">
        {slide.href ? (
          <Link
            to={slide.href}
            className="inline-flex items-center gap-2 rounded-full min-h-[40px] px-4 font-sans font-semibold text-[12px] transition-colors bg-[#FAF4EC] border border-[#D6A27E] text-[#42261B] hover:bg-[#42261B] hover:border-[#42261B] hover:text-[#FAF4EC]"
          >
            <span>Ver protocolo</span>
            <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
          </Link>
        ) : (
          <span className="font-sans text-[11px] text-[#5C341F]">Dra. Marcela Fontes</span>
        )}
      </div>
    </div>
  );
}

export function Carousel_003({
  images,
  slides,
  className,
  showPagination = true,
  showNavigation = true,
  loop = true,
  autoplay = false,
  spaceBetween = 16,
  headingLevel = 3,
}: Readonly<Carousel003Props>) {
  const containerRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const captionRef = useRef<HTMLDivElement>(null);
  const swiperRef = useRef<SwiperInstance | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const normalizedSlides: readonly CoverflowSlideItem[] =
    slides && slides.length > 0
      ? slides
      : images && images.length > 0
        ? images.map((img, index) => ({
            id: `img-slide-${index}`,
            src: img.src,
            alt: img.alt,
          }))
        : DEFAULT_RESULT_SLIDES;

  // Pré-carrega os slides vizinhos quando o visitante demonstra intenção de
  // navegar (toque, arrasto ou troca de slide). Sem intenção, nenhum byte extra
  // é baixado: o carrossel fica leve em conexão lenta.
  const prefetchedRef = useRef<Set<string>>(new Set());

  const prefetchAround = (index: number) => {
    const total = normalizedSlides.length;
    if (total === 0) return;

    for (const offset of [1, -1, 2, -2]) {
      const item = normalizedSlides[(((index + offset) % total) + total) % total];
      if (!item) continue;
      const slot = item.mediaKey ? MEDIA_REGISTRY[item.mediaKey] : undefined;
      const src = item.src || slot?.srcCard || slot?.src;
      if (!src || prefetchedRef.current.has(src)) continue;
      prefetchedRef.current.add(src);
      const preload = new Image();
      preload.decoding = 'async';
      preload.src = src;
    }
  };

  const { contextSafe } = useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        if (!stageRef.current) return;

        gsap.from(stageRef.current, {
          y: 26,
          opacity: 0,
          scale: 0.98,
          duration: 0.75,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: containerRef.current,
            start: 'top 88%',
            once: true,
            invalidateOnRefresh: true,
          },
        });
      });

      return () => mm.revert();
    },
    { scope: containerRef },
  );

  const handleSlideChange = contextSafe((swiper: SwiperInstance) => {
    setActiveIndex(swiper.realIndex);

    if (
      captionRef.current &&
      typeof window !== 'undefined' &&
      !window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      gsap.fromTo(
        captionRef.current,
        { y: 6, opacity: 0.35 },
        { y: 0, opacity: 1, duration: 0.32, ease: 'power2.out', clearProps: 'transform,opacity' },
      );
    }
  });

  const handleSlideClick = (swiper: SwiperInstance, event: MouseEvent | TouchEvent | PointerEvent) => {
    const target = event.target as HTMLElement | null;
    if (target?.closest('a, button')) {
      return;
    }

    const clickedSlideEl =
      (swiper.clickedSlide as HTMLElement | undefined) ||
      target?.closest<HTMLElement>('.swiper-slide');

    if (!clickedSlideEl) {
      return;
    }

    const isActiveSlide = clickedSlideEl.classList.contains('swiper-slide-active');
    if (isActiveSlide) {
      swiper.slideNext(420);
      return;
    }

    const dataIndexAttr = clickedSlideEl.getAttribute('data-swiper-slide-index');
    if (dataIndexAttr !== null) {
      const targetRealIndex = Number.parseInt(dataIndexAttr, 10);
      if (!Number.isNaN(targetRealIndex)) {
        if (loop) {
          swiper.slideToLoop(targetRealIndex, 420);
        } else {
          swiper.slideTo(targetRealIndex, 420);
        }
        return;
      }
    }

    if (typeof swiper.clickedIndex === 'number' && swiper.clickedIndex >= 0) {
      swiper.slideTo(swiper.clickedIndex, 420);
    }
  };

  const activeSlide = normalizedSlides[activeIndex] || normalizedSlides[0];

  return (
    <div
      ref={containerRef}
      className={cn('relative w-full', className)}
      onPointerDown={() => prefetchAround(activeIndex)}
    >
      <div
        ref={stageRef}
        className="relative w-full max-w-5xl mx-auto overflow-hidden py-2"
      >
        <Swiper
          onSwiper={(swiper) => {
            swiperRef.current = swiper;
          }}
          onSlideChange={handleSlideChange}
          onClick={handleSlideClick}
          spaceBetween={spaceBetween}
          speed={420}
          watchSlidesProgress
          autoplay={
            autoplay
              ? {
                  delay: 2800,
                  disableOnInteraction: true,
                }
              : false
          }
          effect="coverflow"
          grabCursor
          slidesPerView="auto"
          centeredSlides
          loop={loop}
          loopAdditionalSlides={2}
          coverflowEffect={{
            rotate: 36,
            stretch: 0,
            depth: 110,
            modifier: 1,
            slideShadows: false,
          }}
          pagination={showPagination ? { clickable: true } : false}
          className="editorial-coverflow"
          modules={[EffectCoverflow, Autoplay, Pagination, Navigation]}
        >
          {normalizedSlides.map((slide, index) => {
            const raw = Math.abs(index - activeIndex);
            const distance = Math.min(raw, normalizedSlides.length - raw);
            return (
              <SwiperSlide key={slide.id}>
                <CoverflowSlideCard
                  slide={slide}
                  headingLevel={headingLevel}
                  deferred={distance > 1}
                />
              </SwiperSlide>
            );
          })}
        </Swiper>
      </div>

      <div className="mt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-t border-[#D6A27E]/45 pt-4">
        <div ref={captionRef} className="min-w-0">
          <div className="flex items-center gap-2 text-[12px] font-sans text-[#5C341F] tabular-nums">
            <span className="font-semibold">
              {String(activeIndex + 1).padStart(2, '0')} /{' '}
              {String(normalizedSlides.length).padStart(2, '0')}
            </span>
            {activeSlide?.eyebrow && (
              <>
                <span aria-hidden="true">·</span>
                <span className="text-[#5C341F] truncate">{activeSlide.eyebrow}</span>
              </>
            )}
          </div>
          {activeSlide?.title && (
            <p className="mt-1 font-serif font-medium text-[20px] leading-[1.2] text-[#42261B]">
              {activeSlide.title}
            </p>
          )}
        </div>

        {showNavigation && (
          <div className="flex items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={() => swiperRef.current?.slidePrev()}
              aria-label="Ver resultado anterior"
              className="inline-flex items-center justify-center w-11 h-11 rounded-full bg-[#F3E1CE] border border-[#D6A27E] text-[#42261B] hover:bg-[#42261B] hover:border-[#42261B] hover:text-[#FAF4EC] transition-colors cursor-pointer"
            >
              <ChevronLeftIcon className="w-5 h-5" strokeWidth={1.5} aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => swiperRef.current?.slideNext()}
              aria-label="Ver próximo resultado"
              className="inline-flex items-center justify-center w-11 h-11 rounded-full bg-[#F3E1CE] border border-[#D6A27E] text-[#42261B] hover:bg-[#42261B] hover:border-[#42261B] hover:text-[#FAF4EC] transition-colors cursor-pointer"
            >
              <ChevronRightIcon className="w-5 h-5" strokeWidth={1.5} aria-hidden="true" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

export function Skiper49({
  slides,
  className,
  headingLevel = 3,
}: Readonly<{
  slides?: readonly CoverflowSlideItem[];
  className?: string;
  headingLevel?: 2 | 3;
}>) {
  return (
    <div className={cn('w-full', className)}>
      <Carousel_003
        slides={slides || DEFAULT_RESULT_SLIDES}
        showPagination
        showNavigation
        loop
        headingLevel={headingLevel}
      />
    </div>
  );
}

export default Skiper49;
