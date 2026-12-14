import { Star } from 'lucide-react';
import { memo } from 'react';
import { GOOGLE_REVIEWS, GOOGLE_REVIEWS_SUMMARY } from '../data/reviews';
import type { GoogleReview } from '../data/reviews';

type Tone = 'light' | 'dark';
type CardSurface = 'light' | 'cream';

const SUMMARY_TONES = {
  dark: {
    value: 'text-[#F3E1CE]',
    stars: 'text-[#C47849]',
    meta: 'text-[#FAF4EC]/80',
    link: 'text-[#FAF4EC] hover:text-[#F3E1CE] decoration-[#D6A27E]/70',
    ring: 'ring-[#5C341F]',
  },
  light: {
    value: 'text-[#42261B]',
    stars: 'text-[#C47849]',
    meta: 'text-[#5C341F]',
    link: 'text-[#42261B] hover:text-[#5C341F] decoration-[#C47849]/70',
    ring: 'ring-[#FAF4EC]',
  },
} as const;

const CARD_SURFACES = {
  light: {
    card: 'bg-[#FAF4EC] border border-[#D6A27E]/40',
    quote: 'text-[#42261B]',
    stars: 'text-[#C47849]',
    author: 'text-[#42261B]',
    meta: 'text-[#5C341F]',
  },
  cream: {
    card: 'bg-[#EAD0B6] border border-[#D6A27E]/50',
    quote: 'text-[#42261B]',
    stars: 'text-[#C47849]',
    author: 'text-[#42261B]',
    meta: 'text-[#5C341F]',
  },
} as const;

export interface ReviewStarsProps {
  readonly rating: number;
  readonly label: string;
  readonly className?: string;
}

const STAR_COUNT = 5;

export function ReviewStars({ rating, label, className = '' }: Readonly<ReviewStarsProps>) {
  const clamped = Math.max(0, Math.min(STAR_COUNT, rating));
  const filledPercent = (clamped / STAR_COUNT) * 100;

  const renderStars = (keyPrefix: string) =>
    Array.from({ length: STAR_COUNT }, (_, index) => (
      <Star
        key={`${keyPrefix}-${index}`}
        className="h-3.5 w-3.5 shrink-0"
        fill="currentColor"
        strokeWidth={0}
      />
    ));

  return (
    <span role="img" aria-label={label} className={`relative inline-flex ${className}`}>
      <span aria-hidden="true" className="flex items-center gap-0.5 opacity-25">
        {renderStars('empty')}
      </span>
      <span
        aria-hidden="true"
        className="absolute inset-y-0 left-0 flex items-center gap-0.5 overflow-hidden"
        style={{ width: `${filledPercent}%` }}
      >
        {renderStars('filled')}
      </span>
    </span>
  );
}

export function GoogleGlyph({ className = 'h-4 w-4' }: Readonly<{ className?: string }>) {
  return (
    <svg viewBox="0 0 48 48" className={className} aria-hidden="true" focusable="false">
      <path
        fill="#EA4335"
        d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"
      />
      <path
        fill="#4285F4"
        d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"
      />
      <path
        fill="#FBBC05"
        d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"
      />
      <path
        fill="#34A853"
        d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"
      />
    </svg>
  );
}

function getInitials(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return '★';
  const first = parts[0]?.[0] ?? '';
  const last = parts.length > 1 ? (parts[parts.length - 1]?.[0] ?? '') : '';
  return `${first}${last}`.toUpperCase();
}

export interface ReviewAvatarProps {
  readonly review: GoogleReview;
  readonly size?: 'sm' | 'md';
  readonly ringClassName?: string;
  readonly loading?: 'eager' | 'lazy';
  readonly className?: string;
}

export function ReviewAvatar({
  review,
  size = 'md',
  ringClassName = '',
  loading = 'lazy',
  className = '',
}: Readonly<ReviewAvatarProps>) {
  const box = size === 'sm' ? 'h-9 w-9 text-[11px]' : 'h-10 w-10 text-[12px]';

  if (!review.avatar) {
    return (
      <span
        aria-hidden="true"
        className={`flex shrink-0 items-center justify-center rounded-full bg-[#C47849] font-sans font-semibold tracking-wide text-[#42261B] ${box} ${ringClassName} ${className}`}
      >
        {getInitials(review.author)}
      </span>
    );
  }

  return (
    <img
      src={review.avatar}
      alt=""
      width={size === 'sm' ? 36 : 40}
      height={size === 'sm' ? 36 : 40}
      loading={loading}
      decoding="async"
      className={`shrink-0 rounded-full object-cover ${box} ${ringClassName} ${className}`}
    />
  );
}

export interface ReviewAvatarStackProps {
  readonly tone?: Tone;
  readonly className?: string;
}

export function ReviewAvatarStack({
  tone = 'light',
  className = '',
}: Readonly<ReviewAvatarStackProps>) {
  const { ring } = SUMMARY_TONES[tone];
  const withPhoto = GOOGLE_REVIEWS.filter((review) => Boolean(review.avatar));
  const remaining = GOOGLE_REVIEWS_SUMMARY.count - withPhoto.length;

  return (
    <span className={`flex items-center ${className}`} aria-hidden="true">
      {withPhoto.map((review, index) => (
        <ReviewAvatar
          key={review.id}
          review={review}
          size="sm"
          loading="eager"
          ringClassName={`ring-2 ${ring}`}
          className={index === 0 ? '' : '-ml-3'}
        />
      ))}
      <span
        className={`-ml-3 flex h-9 w-9 items-center justify-center rounded-full bg-[#C47849] font-sans text-[10px] font-semibold text-[#42261B] ring-2 ${ring}`}
      >
        +{remaining}
      </span>
    </span>
  );
}

export interface GoogleRatingSummaryProps {
  readonly rating: string;
  readonly count: number;
  readonly profileUrl?: string;
  readonly tone?: Tone;
}

export function GoogleRatingSummary({
  rating,
  count,
  profileUrl,
  tone = 'light',
}: Readonly<GoogleRatingSummaryProps>) {
  const styles = SUMMARY_TONES[tone];

  return (
    <div className="flex flex-col gap-5 md:flex-row md:items-center md:gap-8">
      <div className="flex items-center gap-4">
        <ReviewAvatarStack tone={tone} />

        <div>
          <div className="flex items-center gap-2.5">
            <span
              className={`font-serif text-[42px] font-medium leading-none tabular-nums ${styles.value}`}
            >
              {rating}
            </span>
            <ReviewStars
              rating={Number(rating)}
              label={`Nota ${rating} de 5 no Google`}
              className={styles.stars}
            />
          </div>
          <p className={`mt-1.5 font-sans text-[14px] leading-[1.4] ${styles.meta}`}>
            {count} avaliações no Google
          </p>
        </div>
      </div>

      {profileUrl && (
        <a
          href={profileUrl}
          target="_blank"
          rel="noopener noreferrer"
          className={`inline-flex items-center gap-2 whitespace-nowrap font-sans text-[13px] font-medium underline underline-offset-4 transition-colors duration-150 ${styles.link}`}
        >
          <GoogleGlyph className="h-4 w-4 shrink-0" />
          Ver no Google
        </a>
      )}
    </div>
  );
}

export interface GoogleReviewCardProps {
  readonly review: GoogleReview;
  readonly surface?: CardSurface;
}

export const GoogleReviewCard = memo(function GoogleReviewCard({
  review,
  surface = 'cream',
}: Readonly<GoogleReviewCardProps>) {
  const styles = CARD_SURFACES[surface];

  return (
    <blockquote className={`flex h-full flex-col rounded-[14px] p-6 lg:p-7 ${styles.card}`}>
      <ReviewStars
        rating={review.rating}
        label={`${review.rating} de 5 estrelas`}
        className={styles.stars}
      />

      <p className={`mt-4 flex-1 font-sans text-[15px] leading-[1.7] ${styles.quote}`}>
        “{review.text}”
      </p>

      <footer className="mt-6 flex items-center gap-3">
        <ReviewAvatar review={review} size="md" />
        <div className="min-w-0">
          <cite
            className={`block truncate font-sans text-[14px] font-medium not-italic ${styles.author}`}
          >
            {review.author}
          </cite>
          <p
            className={`flex items-center gap-1 font-sans text-[13px] leading-[1.4] ${styles.meta}`}
          >
            <GoogleGlyph className="h-3 w-3 shrink-0" />
            Avaliação pública no Google
          </p>
        </div>
      </footer>
    </blockquote>
  );
});
