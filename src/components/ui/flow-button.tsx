import { ArrowRight } from 'lucide-react';
import type { ReactNode, Ref } from 'react';
import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { gsap, useGSAP } from '../../lib/gsap';

export type FlowButtonVariant =
  | 'primary-light'
  | 'primary-dark'
  | 'secondary-light'
  | 'secondary-dark';

export interface FlowButtonProps {
  readonly children: ReactNode;
  readonly variant?: FlowButtonVariant;
  readonly showArrow?: boolean;
  readonly className?: string;
  readonly fullWidthMobile?: boolean;
  readonly to?: string;
  readonly href?: string;
  readonly external?: boolean;
  readonly type?: 'button' | 'submit' | 'reset';
  readonly onClick?: () => void;
  readonly ariaLabel?: string;
  readonly disabled?: boolean;
}

const FLOW_SURFACES: Record<FlowButtonVariant, { root: string; circle: string }> = {
  'primary-light': {
    root: 'bg-[#42261B] text-[#FAF4EC] border-[#42261B] hover:text-[#42261B]',
    circle: 'bg-[#F3E1CE]',
  },
  'secondary-light': {
    root: 'bg-transparent text-[#42261B] border-[#42261B]/45 hover:text-[#FAF4EC] hover:border-[#42261B]',
    circle: 'bg-[#42261B]',
  },
  'primary-dark': {
    root: 'bg-[#FAF4EC] text-[#42261B] border-[#FAF4EC] hover:text-[#FAF4EC] hover:border-[#42261B]',
    circle: 'bg-[#42261B]',
  },
  'secondary-dark': {
    root: 'bg-transparent text-[#FAF4EC] border-[#D6A27E]/60 hover:text-[#42261B] hover:border-[#FAF4EC]',
    circle: 'bg-[#FAF4EC]',
  },
};

const BASE_CLASSES = [
  'flow-button group relative isolate inline-flex min-h-[48px] lg:min-h-[50px] shrink-0 items-center justify-center overflow-hidden rounded-full',
  'border-[1.5px] px-8 font-sans text-[14px] font-semibold leading-[1.2] tracking-[0.005em] whitespace-nowrap',
  'cursor-pointer select-none',
  'active:scale-[0.98]',
  'disabled:pointer-events-none disabled:opacity-55',
].join(' ');

export function FlowButton({
  children,
  variant = 'primary-light',
  showArrow = true,
  className = '',
  fullWidthMobile = false,
  to,
  href,
  external = false,
  type = 'button',
  onClick,
  ariaLabel,
  disabled = false,
}: Readonly<FlowButtonProps>) {
  const rootRef = useRef<HTMLElement | null>(null);
  const circleRef = useRef<HTMLSpanElement | null>(null);
  const labelRef = useRef<HTMLSpanElement | null>(null);
  const leftArrowRef = useRef<SVGSVGElement | null>(null);
  const rightArrowRef = useRef<SVGSVGElement | null>(null);
  const timelineRef = useRef<gsap.core.Timeline | null>(null);

  useGSAP(
    () => {
      const circle = circleRef.current;
      const label = labelRef.current;
      const leftArrow = leftArrowRef.current;
      const rightArrow = rightArrowRef.current;

      if (!circle || !label) {
        return;
      }

      const mm = gsap.matchMedia();

      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.set(circle, { scale: 0.06, autoAlpha: 0 });
        if (leftArrow) gsap.set(leftArrow, { x: -18, autoAlpha: 0 });
        if (rightArrow) gsap.set(rightArrow, { x: 0, autoAlpha: 1 });

        const timeline = gsap.timeline({
          paused: true,
          defaults: { ease: 'power2.out' },
        });

        timeline
          .to(circle, { scale: 1, autoAlpha: 1, duration: 0.26 }, 0)
          .to(label, { x: showArrow ? 4 : 0, duration: 0.28 }, 0);

        if (leftArrow) {
          timeline.to(leftArrow, { x: 0, autoAlpha: 1, duration: 0.3 }, 0);
        }
        if (rightArrow) {
          timeline.to(rightArrow, { x: 34, autoAlpha: 0, duration: 0.28, ease: 'power2.in' }, 0);
        }

        timelineRef.current = timeline;

        return () => {
          timeline.kill();
          if (timelineRef.current === timeline) {
            timelineRef.current = null;
          }
        };
      });

      return () => {
        mm.revert();
        timelineRef.current = null;
      };
    },
    { scope: rootRef },
  );

  const handleEnter = () => {
    timelineRef.current?.timeScale(1).play();
  };

  const handleLeave = () => {
    timelineRef.current?.timeScale(1.2).reverse();
  };

  const surface = FLOW_SURFACES[variant] ?? FLOW_SURFACES['primary-light'];

  const classes = [
    BASE_CLASSES,
    fullWidthMobile ? 'w-full sm:w-auto' : '',
    surface.root,
    className,
  ]
    .filter(Boolean)
    .join(' ');

  const content = (
    <>
      <span
        ref={circleRef}
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 z-0 m-auto h-[600px] w-[600px] rounded-full opacity-0 ${surface.circle}`}
      />

      {showArrow && (
        <ArrowRight
          ref={leftArrowRef}
          aria-hidden="true"
          strokeWidth={1.5}
          className="pointer-events-none absolute left-4 z-10 h-4 w-4 stroke-current opacity-0"
        />
      )}

      <span ref={labelRef} className="relative z-10">
        {children}
      </span>

      {showArrow && (
        <ArrowRight
          ref={rightArrowRef}
          aria-hidden="true"
          strokeWidth={1.5}
          className="pointer-events-none absolute right-4 z-10 h-4 w-4 stroke-current"
        />
      )}
    </>
  );

  const interactionProps = {
    'data-variant': variant,
    onPointerEnter: handleEnter,
    onPointerLeave: handleLeave,
  };

  if (to) {
    return (
      <Link
        ref={rootRef as Ref<HTMLAnchorElement>}
        to={to}
        onClick={onClick}
        aria-label={ariaLabel}
        className={classes}
        {...interactionProps}
      >
        {content}
      </Link>
    );
  }

  if (href) {
    return (
      <a
        ref={rootRef as Ref<HTMLAnchorElement>}
        href={href}
        target={external ? '_blank' : undefined}
        rel={external ? 'noopener noreferrer' : undefined}
        onClick={onClick}
        aria-label={ariaLabel}
        className={classes}
        {...interactionProps}
      >
        {content}
      </a>
    );
  }

  return (
    <button
      ref={rootRef as Ref<HTMLButtonElement>}
      type={type}
      onClick={onClick}
      aria-label={ariaLabel}
      disabled={disabled}
      className={classes}
      {...interactionProps}
    >
      {content}
    </button>
  );
}
