import {useState} from 'react';

interface TravelImageProps {
  src: string;
  alt: string;
  fallbackTitle: string;
  className?: string;
  loading?: 'eager' | 'lazy';
}

// Displays a travel photograph and swaps to a styled Sandstone & Palm fallback if loading fails
export function TravelImage({
  src,
  alt,
  fallbackTitle,
  className = '',
  loading = 'lazy',
}: TravelImageProps) {
  // Track whether the image failed to load so we never show a broken image icon
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`fallback-surface flex flex-col items-center justify-center p-6 text-center ${className}`}
      >
        {/* Minimal temple gopuram outline icon for visual continuity */}
        <svg
          width="36"
          height="36"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
          className="mb-3 opacity-80"
        >
          <path d="M4 21h16" />
          <path d="M6 21v-4h12v4" />
          <path d="M8 17v-5h8v5" />
          <path d="M10 12V7h4v5" />
          <path d="M12 3v4" />
        </svg>
        <p className="font-heading text-base font-medium tracking-wide">
          {fallbackTitle}
        </p>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
