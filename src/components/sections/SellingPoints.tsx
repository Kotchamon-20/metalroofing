import React from 'react';
import { ShieldIcon, FlameIcon, WindIcon, ClockIcon } from 'lucide-react';
export const SellingPoints = () => {
  const features = [{
    icon: <ShieldIcon size={40} className="text-primary" />,
    title: 'Unmatched Durability',
    description: 'Our metal roofs are engineered to withstand extreme weather conditions and last 2-3 times longer than traditional roofing materials.'
  }, {
    icon: <FlameIcon size={40} className="text-primary" />,
    title: 'Fire Resistant',
    description: 'Metal roofing has a Class A fire rating, providing superior protection for your home and potentially lowering insurance premiums.'
  }, {
    icon: <WindIcon size={40} className="text-primary" />,
    title: 'Wind Resistant',
    description: 'Engineered to withstand winds up to 140 mph, our metal roofing systems provide exceptional protection during storms and hurricanes.'
  }, {
    icon: <ClockIcon size={40} className="text-primary" />,
    title: 'Long-lasting Investment',
    description: 'With a lifespan of 50+ years and minimal maintenance, metal roofing offers the lowest lifetime cost of any roofing material.'
  }];
  return <section className="py-16 md:py-24 bg-white">
      <div className="container mx-auto px-4 md:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Why Metal Roofing <span className="text-primary">Stands Above</span>{' '}
            the Rest
          </h2>
          <p className="text-gray-600 max-w-3xl mx-auto">
            Metal roofing offers unmatched benefits that make it the superior
            choice for homeowners looking for quality, durability, and long-term
            value.
          </p>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => <div key={index} className="bg-white p-6 rounded-lg shadow-lg hover:shadow-xl transition-shadow border-t-4 border-primary">
              <div className="mb-4">{feature.icon}</div>
              <h3 className="text-xl font-bold mb-2">{feature.title}</h3>
              <p className="text-gray-600">{feature.description}</p>
            </div>)}
        </div>
      </div>
    </section>;
};