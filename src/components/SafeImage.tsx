import { useState } from 'react';

interface SafeImageProps {
  src?: string;
  alt: string;
  className?: string;
  fallbackLabel?: string;
  fallbackColor?: string;
}

export function SafeImage({
  src,
  alt,
  className = '',
  fallbackLabel = 'Orchard Press',
  fallbackColor = '#1F4D36',
}: SafeImageProps) {
  const [failed, setFailed] = useState(false);

  if (!src || failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-[#EFECE5] text-[#1C241E] p-6 select-none ${className}`}
      >
        <svg
          width="36"
          height="52"
          viewBox="0 0 36 52"
          fill="none"
          aria-hidden="true"
          className="mb-3 opacity-80"
        >
          <rect x="12" y="2" width="12" height="5" rx="1.5" stroke={fallbackColor} strokeWidth="1.75" />
          <path
            d="M13 7V13.5C13 15 8 17.5 8 23V46C8 48.2091 9.79086 50 12 50H24C26.2091 50 28 48.2091 28 46V23C28 17.5 23 15 23 13.5V7"
            stroke={fallbackColor}
            strokeWidth="1.75"
          />
          <rect x="11" y="26" width="14" height="14" rx="1" fill={fallbackColor} fillOpacity="0.12" />
        </svg>
        <span className="font-display text-sm font-medium text-[#1C241E] text-center">
          {fallbackLabel}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
