import { Minus, Plus } from 'lucide-react';
import { useId, useState } from 'react';

export interface FaqItem {
  readonly question: string;
  readonly answer: string;
}

export interface FaqAccordionProps {
  readonly items: readonly FaqItem[];
  readonly defaultOpenFirst?: boolean;
}

export function FaqAccordion({
  items,
  defaultOpenFirst = true,
}: Readonly<FaqAccordionProps>) {
  const [openIndex, setOpenIndex] = useState<number | null>(defaultOpenFirst ? 0 : null);
  const baseId = useId();

  return (
    <div className="border-t border-[#D6A27E]/50">
      {items.map((item, index) => {
        const isOpen = openIndex === index;
        const panelId = `${baseId}-panel-${index}`;
        const buttonId = `${baseId}-button-${index}`;

        return (
          <div key={item.question} className="border-b border-[#D6A27E]/50">
            <h3>
              <button
                id={buttonId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpenIndex(isOpen ? null : index)}
                className="w-full min-h-[56px] py-5 lg:py-6 flex items-center justify-between gap-6 text-left cursor-pointer group"
              >
                <span className="font-sans font-semibold text-[15px] lg:text-[16px] leading-[1.45] text-[#42261B] group-hover:text-[#C47849] transition-colors duration-200">
                  {item.question}
                </span>
                <span
                  className="shrink-0 w-7 h-7 rounded-full border border-[#D6A27E]/55 flex items-center justify-center text-[#C47849] group-hover:border-[#C47849] transition-colors duration-200"
                  aria-hidden="true"
                >
                  {isOpen ? (
                    <Minus className="w-3.5 h-3.5" strokeWidth={1.5} />
                  ) : (
                    <Plus className="w-3.5 h-3.5" strokeWidth={1.5} />
                  )}
                </span>
              </button>
            </h3>
            <div
              id={panelId}
              role="region"
              aria-labelledby={buttonId}
              aria-hidden={!isOpen}
              className={`grid transition-[grid-template-rows,opacity] duration-250 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
              }`}
            >
              <div className="overflow-hidden">
                <div className="pb-6 pr-8">
                  <p className="font-sans text-[15px] leading-[1.7] text-[#5C341F] max-w-[65ch]">
                    {item.answer}
                  </p>
                </div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
