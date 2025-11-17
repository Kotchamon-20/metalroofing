import React from 'react';
import { Button } from '../ui/Button';
import { Image } from '../ui/Image';
export const WhyChooseUs = () => {
  return <section className="py-16 md:py-24 bg-gray-100">
      <div className="container mx-auto px-4 md:px-8">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Why Choose <span className="text-primary">MetalRoofPro</span>?
            </h2>
            <p className="text-gray-600 mb-6">
              We're not just installing roofs; we're providing lasting
              protection for your most valuable asset. Our commitment to quality
              and customer satisfaction sets us apart.
            </p>
            <div className="space-y-4 mb-8">
              <div className="flex gap-4">
                <div className="bg-primary text-white rounded-full w-10 h-10 flex items-center justify-center flex-shrink-0">
                  1
                </div>
                <div>
                  <h3 className="text-xl font-bold">Premium Materials</h3>
                  <p className="text-gray-600">
                    We use only the highest quality metal roofing materials that
                    exceed industry standards.
                  </p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="bg-primary text-white rounded-full w-10 h-10 flex items-center justify-center flex-shrink-0">
                  2
                </div>
                <div>
                  <h3 className="text-xl font-bold">Expert Installation</h3>
                  <p className="text-gray-600">
                    Our certified installers have years of experience and
                    specialized training in metal roofing.
                  </p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="bg-primary text-white rounded-full w-10 h-10 flex items-center justify-center flex-shrink-0">
                  3
                </div>
                <div>
                  <h3 className="text-xl font-bold">Comprehensive Warranty</h3>
                  <p className="text-gray-600">
                    We stand behind our work with industry-leading warranties on
                    materials and labor.
                  </p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="bg-primary text-white rounded-full w-10 h-10 flex items-center justify-center flex-shrink-0">
                  4
                </div>
                <div>
                  <h3 className="text-xl font-bold">Exceptional Service</h3>
                  <p className="text-gray-600">
                    From initial consultation to final inspection, we provide
                    transparent, responsive service.
                  </p>
                </div>
              </div>
            </div>
            <Button to="/about" size="lg">
              Learn More About Us
            </Button>
          </div>
          <div className="relative">
            <div className="rounded-lg overflow-hidden shadow-xl">
              <Image src="https://images.unsplash.com/photo-1622993215810-77e815a5fdb5" alt="Professional metal roof installation" className="w-full h-auto" />
            </div>
            <div className="absolute -bottom-6 -left-6 bg-white p-4 rounded-lg shadow-lg max-w-xs">
              <div className="flex items-center mb-2">
                {[...Array(5)].map((_, i) => <svg key={i} className="w-5 h-5 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118l-2.799-2.034c-.784-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>)}
              </div>
              <p className="font-bold">
                "Best investment we've made for our home. The team was
                professional and the roof looks amazing!"
              </p>
              <p className="text-gray-600 text-sm mt-2">
                - Michael R., Homeowner
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>;
};