import React from 'react';
import { Helmet } from 'react-helmet-async';
import { Hero } from '../components/sections/Hero';
import { Testimonials } from '../components/sections/Testimonials';
import { Button } from '../components/ui/Button';
import { Image } from '../components/ui/Image';
import { CheckIcon, ArrowRightIcon, PhoneIcon, MailIcon } from 'lucide-react';

export const Home = () => {
  const beforeAfterProjects = [
    {
      id: 1,
      title: 'Modern Farmhouse Transformation',
      before: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c',
      after: 'https://images.unsplash.com/photo-1632759145351-1d592919f522',
      location: 'Austin, TX',
      description: 'Complete standing seam metal roof installation'
    },
    {
      id: 2,
      title: 'Historic Home Restoration',
      before: 'https://images.unsplash.com/photo-1575299899528-a8a3dbcebb6e',
      after: 'https://images.unsplash.com/photo-1618090584176-7132b9911544',
      location: 'Boston, MA',
      description: 'Metal shingle installation maintaining historic character'
    },
    {
      id: 3,
      title: 'Commercial Building Upgrade',
      before: 'https://images.unsplash.com/photo-1605808394481-3d00fe3c1d14',
      after: 'https://images.unsplash.com/photo-1605808150359-68d7539b6af6',
      location: 'Denver, CO',
      description: 'Large-scale standing seam installation'
    }
  ];

  return (
    <>
      <Helmet>
        <title>Quality Metal Roofing - Premium Metal Roofing Solutions</title>
        <meta name="description" content="Quality Metal Roofing offers durable, energy-efficient metal roofing solutions for residential and commercial properties. Get a free quote today!" />
        <meta name="keywords" content="metal roofing, roof installation, metal roof cost, metal roofing contractor, durable roofing" />
      </Helmet>
      <Hero />
      
      {/* Welcome Message / Who We Are */}
      <section className="py-16 md:py-24 bg-white">
        <div className="container mx-auto px-4 md:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold mb-6">
                Welcome to <span className="text-primary">Quality Metal Roofing</span>
              </h2>
              <p className="text-gray-600 mb-4 text-lg">
                We are your trusted partner in premium metal roofing solutions. With years of experience and a commitment to excellence, we specialize in providing durable, energy-efficient, and beautiful metal roofs for both residential and commercial properties.
              </p>
              <p className="text-gray-600 mb-6">
                Our team of certified professionals is dedicated to delivering exceptional craftsmanship and outstanding customer service. We understand that your roof is one of the most important investments you'll make for your property, and we're here to ensure it's done right.
              </p>
              <div className="space-y-3 mb-6">
                <div className="flex items-center">
                  <CheckIcon size={20} className="text-primary mr-3 flex-shrink-0" />
                  <span className="text-gray-700">Expert installation by certified professionals</span>
                </div>
                <div className="flex items-center">
                  <CheckIcon size={20} className="text-primary mr-3 flex-shrink-0" />
                  <span className="text-gray-700">Premium materials with industry-leading warranties</span>
                </div>
                <div className="flex items-center">
                  <CheckIcon size={20} className="text-primary mr-3 flex-shrink-0" />
                  <span className="text-gray-700">Comprehensive service from consultation to completion</span>
                </div>
                <div className="flex items-center">
                  <CheckIcon size={20} className="text-primary mr-3 flex-shrink-0" />
                  <span className="text-gray-700">Commitment to customer satisfaction</span>
                </div>
              </div>
              <Button to="/about" size="lg">
                Learn More About Us
                <ArrowRightIcon size={20} className="ml-2" />
              </Button>
            </div>
            <div className="relative">
              <Image 
                src="https://images.unsplash.com/photo-1622993215810-77e815a5fdb5" 
                alt="Quality Metal Roofing team" 
                className="rounded-lg shadow-xl w-full"
              />
              <div className="absolute -bottom-6 -right-6 bg-primary text-white p-6 rounded-lg shadow-lg max-w-xs">
                <p className="text-3xl font-bold mb-2">17+</p>
                <p className="text-lg">Years of Excellence</p>
                <p className="text-sm mt-2 opacity-90">5,000+ Projects Completed</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Before And After */}
      <section className="py-16 md:py-24 bg-gray-100">
        <div className="container mx-auto px-4 md:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Featured <span className="text-primary">Before & After</span>
            </h2>
            <p className="text-gray-600 max-w-3xl mx-auto">
              See the dramatic transformations we've achieved with our premium metal roofing installations.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8 mb-8">
            {beforeAfterProjects.map((project) => (
              <div key={project.id} className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-shadow">
                <div className="grid grid-cols-2 gap-0">
                  <div className="relative">
                    <div className="absolute top-2 left-2 bg-red-500 text-white px-2 py-1 rounded text-xs font-bold z-10">
                      BEFORE
                    </div>
                    <Image 
                      src={project.before} 
                      alt={`${project.title} before`} 
                      className="w-full h-48 object-cover"
                    />
                  </div>
                  <div className="relative">
                    <div className="absolute top-2 right-2 bg-green-500 text-white px-2 py-1 rounded text-xs font-bold z-10">
                      AFTER
                    </div>
                    <Image 
                      src={project.after} 
                      alt={`${project.title} after`} 
                      className="w-full h-48 object-cover"
                    />
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold mb-2">{project.title}</h3>
                  <p className="text-gray-500 text-sm mb-2">{project.location}</p>
                  <p className="text-gray-600 text-sm">{project.description}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="text-center">
            <Button to="/gallery" variant="outline" size="lg">
              View More Projects
              <ArrowRightIcon size={20} className="ml-2" />
            </Button>
          </div>
        </div>
      </section>

      {/* Free Estimate */}
      <section className="py-16 md:py-20 bg-secondary text-white">
        <div className="container mx-auto px-4 md:px-8">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Get Your <span className="text-primary">Free Estimate</span> Today
            </h2>
            <p className="text-xl mb-8 text-gray-300">
              Get a free, no-obligation estimate for your metal roofing project. Our
              experts are ready to help you make the best choice for your home.
            </p>
            <div className="flex flex-col md:flex-row gap-4 justify-center">
              <Button to="/estimates" size="lg">
                Get a Free Estimate
              </Button>
              <Button to="/contact" variant="outline" size="lg">
                Contact Us
              </Button>
            </div>
            <div className="mt-8 flex flex-col md:flex-row gap-6 justify-center">
              <div className="flex items-center justify-center">
                <PhoneIcon size={20} className="mr-2 text-primary" />
                <span>(555) 123-4567</span>
              </div>
              <div className="flex items-center justify-center">
                <MailIcon size={20} className="mr-2 text-primary" />
                <span>info@qualitymetalroofing.com</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <Testimonials />
    </>
  );
};