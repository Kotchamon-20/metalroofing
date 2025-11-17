import React, { useState, useEffect } from 'react';

interface ImageProps extends React.ImgHTMLAttributes<HTMLImageElement> {
  src: string;
  alt: string;
  fallbackSrc?: string;
}

// Better fallback images using data URIs or reliable sources
const DEFAULT_FALLBACK = 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="800" height="600"%3E%3Crect fill="%23E53935" width="800" height="600"/%3E%3Ctext fill="%23FFFFFF" font-family="Arial" font-size="24" x="50%25" y="50%25" text-anchor="middle" dy=".3em"%3EMetal Roofing%3C/text%3E%3C/svg%3E';

export const Image: React.FC<ImageProps> = ({ 
  src, 
  alt, 
  fallbackSrc = DEFAULT_FALLBACK,
  className = '',
  ...props 
}) => {
  const [imgSrc, setImgSrc] = useState(src);
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    // Reset when src changes
    setImgSrc(src);
    setHasError(false);
  }, [src]);

  const handleError = () => {
    if (!hasError && imgSrc !== fallbackSrc) {
      setHasError(true);
      setImgSrc(fallbackSrc);
    }
  };

  // Preload check
  useEffect(() => {
    if (src && src.startsWith('http')) {
      const img = new window.Image();
      img.onerror = () => {
        if (!hasError) {
          setHasError(true);
          setImgSrc(fallbackSrc);
        }
      };
      img.src = src;
    }
  }, [src, fallbackSrc, hasError]);

  return (
    <img
      src={imgSrc}
      alt={alt}
      className={className}
      onError={handleError}
      loading="lazy"
      {...props}
    />
  );
};

