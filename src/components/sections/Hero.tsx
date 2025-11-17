import React, { useState, useEffect } from 'react';
import { Button } from '../ui/Button';
import { CheckIcon } from 'lucide-react';

const HERO_BG = 'https://images.unsplash.com/photo-1632759145351-1d592919f522';
const DEFAULT_BG = 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="1920" height="1080"%3E%3Crect fill="%23212121" width="1920" height="1080"/%3E%3Ctext fill="%23E53935" font-family="Arial" font-size="48" x="50%25" y="50%25" text-anchor="middle" dy=".3em"%3EMetal Roofing%3C/text%3E%3C/svg%3E';

export const Hero = () => {
  const [bgImage, setBgImage] = useState(HERO_BG);
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    setBgImage(HERO_BG);
    setHasError(false);
    
    // Preload check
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
        setBgImage(HERO_BG);
      }
    };
    img.src = HERO_BG;
  }, [hasError]);

  return <section className="relative bg-secondary text-white">
      <div 
        className="absolute inset-0 z-0 opacity-50" 
        style={{
          backgroundImage: `url('${bgImage}')`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat'
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-r from-secondary via-secondary/70 to-transparent z-10"></div>
      <div className="container mx-auto px-4 md:px-8 py-16 md:py-24 lg:py-32 relative z-20">
        <div className="max-w-2xl">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-4">
            Premium Metal Roofing{' '}
            <span className="text-primary">Solutions</span>
          </h1>
          <p className="text-xl mb-8 text-gray-200">
            Protect your home with durable, energy-efficient metal roofing that
            lasts a lifetime.
          </p>
          <div className="grid grid-cols-2 gap-4 mb-8">
            <div className="flex items-center">
              <CheckIcon size={20} className="text-primary mr-2" />
              <span>50+ Year Lifespan</span>
            </div>
            <div className="flex items-center">
              <CheckIcon size={20} className="text-primary mr-2" />
              <span>Fire Resistant</span>
            </div>
            <div className="flex items-center">
              <CheckIcon size={20} className="text-primary mr-2" />
              <span>Energy Efficient</span>
            </div>
            <div className="flex items-center">
              <CheckIcon size={20} className="text-primary mr-2" />
              <span>Wind Resistant</span>
            </div>
          </div>
          <div className="flex flex-col sm:flex-row gap-4">
            <Button to="/estimates" size="lg">
              Get a Free Estimate
            </Button>
            <Button to="/products" variant="outline" size="lg">
              Explore Products
            </Button>
          </div>
        </div>
      </div>
    </section>;
};