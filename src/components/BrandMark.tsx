import { SITE_CONFIG } from '../data/siteConfig';

export interface BrandMarkProps {
  readonly variant?: 'light' | 'dark';
  readonly size?: 'header' | 'footer';
}

export function BrandMark({ variant = 'light', size = 'header' }: Readonly<BrandMarkProps>) {
  const isDarkSurface = variant === 'dark';

  return (
    <span className="inline-flex flex-col leading-none select-none">
      <span
        className={`font-serif font-medium tracking-[-0.01em] whitespace-nowrap ${
          size === 'footer'
            ? 'text-[26px] leading-[1.05]'
            : 'text-[21px] lg:text-[25px] leading-[1.05]'
        } ${isDarkSurface ? 'text-[#F3E1CE]' : 'text-[#42261B]'}`}
      >
        {SITE_CONFIG.brandName}
      </span>
      <span
        className={`font-sans font-semibold uppercase tracking-[0.14em] mt-1 whitespace-nowrap ${
          size === 'footer' ? 'text-[9px]' : 'text-[8.5px] lg:text-[9px]'
        } ${isDarkSurface ? 'text-[#D6A27E]' : 'text-[#5C341F]'}`}
      >
        {SITE_CONFIG.brandSubtitle}
      </span>
    </span>
  );
}
