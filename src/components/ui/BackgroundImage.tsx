import React, { useState, useEffect } from 'react';

interface BackgroundImageProps {
  src: string;
  fallbackSrc?: string;
  className?: string;
  style?: React.CSSProperties;
}

const DEFAULT_FALLBACK = 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="1920" height="1080"%3E%3Crect fill="%23212121" width="1920" height="1080"/%3E%3Ctext fill="%23E53935" font-family="Arial" font-size="48" x="50%25" y="50%25" text-anchor="middle" dy=".3em"%3EMetal Roofing%3C/text%3E%3C/svg%3E';

export const BackgroundImage: React.FC<BackgroundImageProps> = ({
  src,
  fallbackSrc = DEFAULT_FALLBACK,
  className = '',
  style = {},
}) => {
  const [imageSrc, setImageSrc] = useState(src);
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    setImageSrc(src);
    setHasError(false);
    
    // Preload check
    if (src && src.startsWith('http')) {
      const img = new window.Image();
      img.onerror = () => {
        if (!hasError) {
          setHasError(true);
          setImageSrc(fallbackSrc);
        }
      };
      img.onload = () => {
        if (hasError) {
          setHasError(false);
          setImageSrc(src);
        }
      };
      img.src = src;
    }
  }, [src, fallbackSrc, hasError]);

  return (
    <div
      className={className}
      style={{
        backgroundImage: `url('${imageSrc}')`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        ...style,
      }}
      onError={() => {
        if (!hasError) {
          setHasError(true);
          setImageSrc(fallbackSrc);
        }
      }}
    />
  );
};

