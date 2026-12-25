import { useState } from 'react';
import { UtensilsCrossed } from 'lucide-react';

interface SafeImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackLabel?: string;
  fallbackVariant?: 'dark' | 'light' | 'logo';
  loading?: 'lazy' | 'eager';
}

export function SafeImage({
  src,
  alt,
  className = '',
  fallbackLabel,
  fallbackVariant = 'light',
  loading = 'eager',
}: SafeImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    if (fallbackVariant === 'logo') {
      return (
        <span
          className={`inline-flex items-center font-script text-3xl text-champagne-gold select-none whitespace-nowrap ${className}`}
          aria-label={alt}
        >
          Alho Pan
        </span>
      );
    }

    const bgClass =
      fallbackVariant === 'dark'
        ? 'bg-gradient-to-br from-dark-wine via-brand-dark to-deep-burgundy text-champagne-gold'
        : 'bg-gradient-to-br from-warm-cream via-light-surface to-champagne-gold/35 text-deep-burgundy';

    return (
      <div
        className={`flex flex-col items-center justify-center gap-2 p-6 text-center ${bgClass} ${className}`}
        role="img"
        aria-label={alt}
      >
        <UtensilsCrossed className="h-8 w-8 opacity-75" aria-hidden="true" />
        <span className="font-label text-label-md uppercase tracking-wider opacity-85">
          {fallbackLabel || alt}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      className={className}
      loading={loading}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
    />
  );
}
