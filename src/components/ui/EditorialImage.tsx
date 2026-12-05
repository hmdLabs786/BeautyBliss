import React, { useState } from 'react';
import { Sparkles } from 'lucide-react';

interface EditorialImageProps extends React.ImgHTMLAttributes<HTMLImageElement> {
  fallbackLabel?: string;
}

export const EditorialImage: React.FC<EditorialImageProps> = ({
  src,
  alt,
  className = '',
  fallbackLabel,
  ...props
}) => {
  const [hasError, setHasError] = useState(false);

  if (hasError || !src) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-bg-secondary text-text-muted ${className}`}
        role="img"
        aria-label={alt}
      >
        <Sparkles className="h-6 w-6 text-accent-subtle/70 mb-2" />
        <span className="font-editorial text-sm italic tracking-wide">
          {fallbackLabel || alt || 'BeautyBliss Studio'}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      onError={() => setHasError(true)}
      className={className}
      loading="lazy"
      {...props}
    />
  );
};
