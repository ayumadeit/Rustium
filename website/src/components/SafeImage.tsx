import { useState } from 'react';
import { ImageOff } from 'lucide-react';

interface SafeImageProps {
  src: string;
  alt: string;
  className?: string;
  imgClassName?: string;
  loading?: 'eager' | 'lazy';
  decoding?: 'sync' | 'async' | 'auto';
  fetchPriority?: 'high' | 'low' | 'auto';
  fallbackLabel?: string;
}

export function SafeImage({
  src,
  alt,
  className = '',
  imgClassName = 'h-full w-full object-cover',
  loading = 'lazy',
  decoding = 'async',
  fetchPriority = 'auto',
  fallbackLabel,
}: SafeImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        className={`flex flex-col items-center justify-center gap-2 bg-gradient-to-br from-[var(--c25162E)] via-[var(--c1A1021)] to-[var(--c120B16)] px-4 text-center text-[var(--cB9A3B5)] ${className}`}
        role="img"
        aria-label={alt}
      >
        <ImageOff className="h-6 w-6 text-[var(--cF26C9C)]/75" strokeWidth={1.5} />
        <span className="text-xs font-medium tracking-wide">
          {fallbackLabel ?? alt}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      decoding={decoding}
      fetchPriority={fetchPriority}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={imgClassName}
    />
  );
}
