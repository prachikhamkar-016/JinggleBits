import { useState, type CSSProperties } from 'react';
import { Snowflake } from 'lucide-react';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  style?: CSSProperties;
  fallbackTitle?: string;
  fallbackTone?: 'dark' | 'light';
  loading?: 'eager' | 'lazy';
  decoding?: 'async' | 'sync' | 'auto';
}

export function ResilientImage({
  src,
  alt,
  className = '',
  style,
  fallbackTitle,
  fallbackTone = 'dark',
  loading = 'eager',
  decoding = 'async',
}: ResilientImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    const isDark = fallbackTone === 'dark';
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex h-full w-full flex-col items-center justify-center gap-3 p-8 text-center ${
          isDark
            ? 'bg-gradient-to-br from-[#16232D] via-[#0F1419] to-[#164B35]/70 text-[#FFF8EB]/85'
            : 'bg-gradient-to-br from-[#EEF1F4] via-[#E5DED4] to-[#D5B46A]/25 text-[#252525]/80'
        } ${className}`}
      >
        <Snowflake
          className={`h-8 w-8 stroke-[1.25] ${isDark ? 'text-[#D5B46A]' : 'text-[#164B35]'}`}
          aria-hidden="true"
        />
        {fallbackTitle && (
          <span className="font-serif text-xl tracking-wide">{fallbackTitle}</span>
        )}
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      decoding={decoding}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
      style={style}
    />
  );
}
