import React from 'react';
import { Image } from '../ui/Image';

interface TestimonialProps {
  quote: string;
  name: string;
  location: string;
  image?: string;
}
const Testimonial = ({
  quote,
  name,
  location,
  image
}: TestimonialProps) => <div className="bg-white p-6 rounded-lg shadow-lg border border-gray-100">
    <div className="flex items-center mb-4">
      {[...Array(5)].map((_, i) => <svg key={i} className="w-5 h-5 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118l-2.799-2.034c-.784-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>)}
    </div>
    <p className="text-gray-600 mb-6 italic">"{quote}"</p>
    <div className="flex items-center">
      {image ? <Image src={image} alt={name} className="w-12 h-12 rounded-full object-cover mr-4" /> : <div className="w-12 h-12 rounded-full bg-gray-200 flex items-center justify-center mr-4">
          <span className="text-gray-500 font-bold">{name.charAt(0)}</span>
        </div>}
      <div>
        <h4 className="font-bold">{name}</h4>
        <p className="text-sm text-gray-500">{location}</p>
      </div>
    </div>
  </div>;
export const Testimonials = () => {
  const testimonials = [{
    quote: "The metal roof installed by MetalRoofPro has completely transformed our home. Not only does it look stunning, but we've already noticed a difference in our energy bills.",
    name: 'Jennifer L.',
    location: 'Homeowner in Texas'
  }, {
    quote: "After our metal roof was installed, we survived a major storm that damaged many of our neighbors' traditional shingle roofs. Ours remained perfectly intact.",
    name: 'Robert M.',
    location: 'Homeowner in Florida'
  }, {
    quote: 'The team was professional, clean, and efficient. They completed our roof ahead of schedule and the quality of workmanship is exceptional.',
    name: 'Sarah K.',
    location: 'Homeowner in California'
  }];
  return <section className="py-16 md:py-24 bg-white">
      <div className="container mx-auto px-4 md:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            What Our <span className="text-primary">Clients Say</span>
          </h2>
          <p className="text-gray-600 max-w-3xl mx-auto">
            Don't just take our word for it. Here's what homeowners across the
            country are saying about their MetalRoofPro experience.
          </p>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => <Testimonial key={index} {...testimonial} />)}
        </div>
      </div>
    </section>;
};