import { ArrowRight } from 'lucide-react';
import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { MEDIA_REGISTRY } from '../data/media';
import { type ProcedureData, getProcedurePath } from '../data/procedures';
import { gsap, useGSAP } from '../lib/gsap';
import { EditorialMediaFrame } from './EditorialMediaFrame';

export interface ProcedureRowListProps {
  readonly procedures: readonly ProcedureData[];
  readonly showNumbers?: boolean;
  readonly ctaLabel?: string;
}

interface BentoCardButtonProps {
  readonly label: string;
  readonly dark?: boolean;
}

function BentoCardButton({ label, dark = false }: Readonly<BentoCardButtonProps>) {
  return (
    <span
      className={`inline-flex items-center justify-center gap-2.5 rounded-full min-h-[44px] px-5 font-sans font-semibold text-[13px] transition-[background-color,border-color,color] duration-200 ${
        dark
          ? 'bg-[#F3E1CE] border border-[#F3E1CE] text-[#42261B] group-hover:bg-[#EAD0B6] group-hover:border-[#EAD0B6]'
          : 'bg-[#F3E1CE] border border-[#D6A27E] text-[#42261B] group-hover:bg-[#42261B] group-hover:border-[#42261B] group-hover:text-[#FAF4EC]'
      }`}
    >
      <span>{label}</span>
      <ArrowRight
        className={`w-4 h-4 transition-transform duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-1 ${
          dark ? 'text-[#42261B]' : 'text-[#C47849] group-hover:text-[#D6A27E]'
        }`}
        strokeWidth={1.5}
        aria-hidden="true"
      />
    </span>
  );
}

export function ProcedureRowList({
  procedures,
  showNumbers = true,
  ctaLabel = 'Ver procedimento',
}: Readonly<ProcedureRowListProps>) {
  const containerRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        const cards = gsap.utils.toArray<HTMLElement>('[data-proc-card]');
        if (cards.length === 0) return;

        gsap.fromTo(
          cards,
          { y: 22 },
          {
            y: 0,
            duration: 0.4,
            stagger: 0.08,
            ease: 'power2.out',
            immediateRender: false,
            scrollTrigger: {
              trigger: containerRef.current,
              start: 'top 88%',
              once: true,
              invalidateOnRefresh: true,
            },
          },
        );
      });

      return () => mm.revert();
    },
    { scope: containerRef, dependencies: [procedures] },
  );

  // Ordenar colocando procedimentos com foto real nas posições hero do mosaico bento
  const orderedProcedures = [
    ...procedures.filter((proc) => Boolean(MEDIA_REGISTRY[proc.mediaKey]?.src)),
    ...procedures.filter((proc) => !MEDIA_REGISTRY[proc.mediaKey]?.src),
  ];

  const getIndexLabel = (idx: number) =>
    String(idx + 1).padStart(2, '0');

  // Fileira de 3 blocos (Corporais) — mesmo padrão dos cards com foto
  if (orderedProcedures.length === 3) {
    return (
      <div
        ref={containerRef}
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-5 lg:gap-6 items-start"
      >
        {orderedProcedures.map((body) => {
          const mediaSlot = MEDIA_REGISTRY[body.mediaKey];
          const hasPhoto = Boolean(mediaSlot?.src);

          if (hasPhoto) {
            return (
              <Link
                key={body.slug}
                to={getProcedurePath(body.slug)}
                data-proc-card
                className="group md:col-span-1 lg:col-span-4 card-editorial-surface rounded-[16px] overflow-hidden flex flex-col transition-[border-color,box-shadow] duration-200"
              >
                <div
                  className={`relative w-full overflow-hidden ${
                    mediaSlot?.aspectClass ?? 'aspect-square'
                  }`}
                >
                  <EditorialMediaFrame
                    mediaKey={body.mediaKey}
                    variant="card"
                    aspectOverrideClass="h-full"
                    className="h-full"
                  />

                  <div className="absolute bottom-5 left-5 z-10">
                    <BentoCardButton label={ctaLabel} dark />
                  </div>
                </div>

                <div className="flex flex-1 flex-col border-t border-[#D6A27E]/40 bg-[#FAF4EC] p-6 lg:p-7">
                  <span className="flex items-center gap-2 text-[#C47849]">
                    {showNumbers && (
                      <span className="eyebrow-numeral">{body.number}</span>
                    )}
                    <span className="eyebrow">{body.categoryLabel}</span>
                  </span>
                  <h3 className="mt-2 font-serif font-medium text-[26px] lg:text-[30px] leading-[1.14] text-[#42261B]">
                    {body.shortName}
                  </h3>
                  <p className="mt-2 font-sans text-[14px] lg:text-[15px] leading-[1.65] text-[#5C341F]">
                    {body.homeSubtext || body.subtitle}
                  </p>
                </div>
              </Link>
            );
          }

          return (
            <Link
              key={body.slug}
              to={getProcedurePath(body.slug)}
              data-proc-card
              className="group md:col-span-1 lg:col-span-4 card-editorial-surface rounded-[16px] p-6 lg:p-7 flex flex-col justify-between transition-[border-color,box-shadow] duration-200 border-t-2 border-t-[#C47849]/75"
            >
              <div>
                <span className="flex items-center gap-2 text-[#C47849]">
                  {showNumbers && <span className="eyebrow-numeral">{body.number}</span>}
                  <span className="eyebrow">{body.categoryLabel}</span>
                </span>
                <h3 className="mt-3 font-serif font-medium text-[26px] lg:text-[28px] leading-[1.14] text-[#42261B]">
                  {body.shortName}
                </h3>
                <p className="mt-3 font-sans text-[14px] lg:text-[15px] leading-[1.65] text-[#5C341F]">
                  {body.homeSubtext || body.subtitle}
                </p>
              </div>
              <div className="mt-7 pt-5 border-t border-[#D6A27E]/40">
                <BentoCardButton label={ctaLabel} />
              </div>
            </Link>
          );
        })}
      </div>
    );
  }

  // Fallback para outros conjuntos (ex.: procedimentos relacionados com 2 ou 4 itens)
  return (
    <div ref={containerRef} className="grid grid-cols-1 md:grid-cols-2 gap-6">
      {orderedProcedures.map((proc, idx) => {
        const hasPhoto = Boolean(MEDIA_REGISTRY[proc.mediaKey]?.src);
        return (
          <Link
            key={proc.slug}
            to={getProcedurePath(proc.slug)}
            data-proc-card
            className="group card-editorial-surface rounded-[16px] overflow-hidden flex flex-col transition-[border-color,box-shadow] duration-200"
          >
            {hasPhoto && (
              <div className="relative aspect-square w-full overflow-hidden">
                <EditorialMediaFrame
                  mediaKey={proc.mediaKey}
                  variant="card"
                  aspectOverrideClass="h-full"
                  className="h-full"
                />

                <div className="absolute bottom-5 left-5 z-10">
                  <BentoCardButton label={ctaLabel} dark />
                </div>
              </div>
            )}
            <div
              className={`flex flex-1 flex-col bg-[#FAF4EC] p-6 lg:p-7 ${
                hasPhoto ? 'border-t border-[#D6A27E]/40' : 'justify-between'
              }`}
            >
              <div>
                <span className="flex items-center gap-2 text-[#C47849]">
                  {showNumbers && (
                    <span className="eyebrow-numeral">{getIndexLabel(idx)}</span>
                  )}
                  <span className="eyebrow">{proc.categoryLabel}</span>
                </span>
                <h3 className="mt-2.5 font-serif font-medium text-[26px] leading-[1.15] text-[#42261B]">
                  {proc.shortName}
                </h3>
                <p className="mt-2.5 font-sans text-[14px] leading-[1.65] text-[#5C341F]">
                  {proc.homeSubtext || proc.subtitle}
                </p>
              </div>
              {!hasPhoto && (
                <div className="mt-6 pt-4 border-t border-[#D6A27E]/40">
                  <BentoCardButton label={ctaLabel} />
                </div>
              )}
            </div>
          </Link>
        );
      })}
    </div>
  );
}
