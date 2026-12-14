import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { MEDIA_REGISTRY } from '../data/media';
import { getProcedurePath, type ProcedureData } from '../data/procedures';
import { ScrollReveal } from './ScrollReveal';

export interface ProcedureCollageProps {
  readonly procedures: readonly ProcedureData[];
  readonly columnsClassName?: string;
  readonly showNumbers?: boolean;
}

/**
 * Mosaico editorial de procedimentos.
 * As fotos entram na proporção natural (h-auto, sem object-cover) e são
 * distribuídas em colunas, como uma colagem. O nome do procedimento fica
 * dentro da imagem, em um selo sólido, sem legenda abaixo.
 */
export function ProcedureCollage({
  procedures,
  columnsClassName = 'columns-1 sm:columns-2 lg:columns-3',
  showNumbers = true,
}: Readonly<ProcedureCollageProps>) {
  return (
    <div className={`${columnsClassName} gap-5 lg:gap-6 [column-fill:balance]`}>
      {procedures.map((procedure, index) => {
        const media = MEDIA_REGISTRY[procedure.mediaKey];
        const number = procedure.number || String(index + 1).padStart(2, '0');

        return (
          <ScrollReveal key={procedure.slug} className="mb-5 break-inside-avoid lg:mb-6">
            <Link
              to={getProcedurePath(procedure.slug)}
              aria-label={`Ver procedimento: ${procedure.shortName}`}
              className="group relative block overflow-hidden rounded-[14px] bg-[#F3E1CE] ring-1 ring-[#D6A27E]/25 transition-[box-shadow] duration-200 hover:ring-[#C47849]/45 hover:shadow-[0_18px_38px_-26px_rgba(66,38,27,0.28)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C47849] focus-visible:ring-offset-4 focus-visible:ring-offset-[#EAD0B6]"
            >
              {media?.src ? (
                <img
                  src={media.srcCard ?? media.src}
                  alt={media.alt}
                  loading="lazy"
                  decoding="async"
                  className="block h-auto w-full"
                />
              ) : (
                <div className="flex aspect-[4/5] w-full flex-col justify-between p-5">
                  <span className="eyebrow-numeral text-[#5C341F]">{number}</span>
                  <p className="font-serif text-[24px] leading-[1.1] text-[#42261B]">
                    {procedure.shortName}
                  </p>
                </div>
              )}

              <div className="absolute inset-x-3 bottom-3 flex items-end justify-between gap-3">
                <span className="inline-flex min-w-0 flex-1 items-center gap-2 rounded-full bg-[#F3E1CE] px-3.5 py-2 font-sans text-[11px] font-semibold leading-[1.25] text-[#42261B] shadow-[0_10px_24px_-14px_rgba(66,38,27,0.5)]">
                  {showNumbers && <span className="tabular-nums">{number}</span>}
                  <span className="min-w-0 break-words">{procedure.shortName}</span>
                </span>

                <span
                  aria-hidden="true"
                  className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#42261B] text-[#FAF4EC] transition-colors duration-200 group-hover:bg-[#5C341F]"
                >
                  <ArrowRight className="h-4 w-4" strokeWidth={1.5} />
                </span>
              </div>
            </Link>
          </ScrollReveal>
        );
      })}
    </div>
  );
}
