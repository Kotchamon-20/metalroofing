import React, { useState, useEffect } from 'react';

interface PageHeaderProps {
  title: string;
  subtitle?: string;
  backgroundImage?: string;
}

const DEFAULT_BG = 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="1920" height="1080"%3E%3Crect fill="%23212121" width="1920" height="1080"/%3E%3Ctext fill="%23E53935" font-family="Arial" font-size="48" x="50%25" y="50%25" text-anchor="middle" dy=".3em"%3EMetal Roofing%3C/text%3E%3C/svg%3E';

export const PageHeader = ({
  title,
  subtitle,
  backgroundImage = 'https://images.unsplash.com/photo-1632759145351-1d592919f522'
}: PageHeaderProps) => {
  const [bgImage, setBgImage] = useState(backgroundImage);
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    setBgImage(backgroundImage);
    setHasError(false);
    
    // Preload check
    if (backgroundImage && backgroundImage.startsWith('http')) {
      const img = new window.Image();
      img.onerror = () => {
        if (!hasError) {
          setHasError(true);
          setBgImage(DEFAULT_BG);
        }
      };
      img.onload = () => {
        if (hasError) {
          setHasError(false);
          setBgImage(backgroundImage);
        }
      };
      img.src = backgroundImage;
    }
  }, [backgroundImage, hasError]);

  return <section className="relative bg-secondary text-white py-16 md:py-20">
      <div 
        className="absolute inset-0 z-0 opacity-50" 
        style={{
          backgroundImage: `url('${bgImage}')`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat'
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-r from-secondary via-secondary/80 to-secondary/50 z-10"></div>
      <div className="container mx-auto px-4 md:px-8 relative z-20">
        <div className="max-w-3xl">
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4">
            {title}
          </h1>
          {subtitle && <p className="text-lg md:text-xl text-gray-200">{subtitle}</p>}
        </div>
      </div>
    </section>;
};