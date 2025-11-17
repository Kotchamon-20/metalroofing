import React from 'react';
import { Helmet } from 'react-helmet-async';
import { PageHeader } from '../components/ui/PageHeader';
import { CallToAction } from '../components/sections/CallToAction';
import { Button } from '../components/ui/Button';
import { Image } from '../components/ui/Image';
import { CheckIcon, CalendarIcon, MapPinIcon, BuildingIcon } from 'lucide-react';

export const CaseStudies = () => {
  const caseStudies = [
    {
      id: 1,
      title: 'Historic Church Restoration with Copper Roofing',
      location: 'Charleston, SC',
      date: '2023',
      type: 'Commercial',
      image: 'https://images.unsplash.com/photo-1575299899528-a8a3dbcebb6e',
      challenge: 'Restoring a 150-year-old historic church while maintaining its architectural integrity and meeting modern building codes.',
      solution: 'We used traditional copper roofing techniques combined with modern installation methods to create a roof that honors the building\'s history while providing superior protection.',
      results: [
        '100+ year lifespan with minimal maintenance',
        'Maintained historic aesthetic',
        'Improved energy efficiency by 30%',
        'Completed ahead of schedule'
      ],
      metrics: {
        projectDuration: '6 weeks',
        squareFootage: '8,500 sq ft',
        material: 'Copper Standing Seam',
        warranty: '50 years'
      }
    },
    {
      id: 2,
      title: 'Modern Farmhouse with Standing Seam Metal Roof',
      location: 'Austin, TX',
      date: '2023',
      type: 'Residential',
      image: 'https://images.unsplash.com/photo-1632759145351-1d592919f522',
      challenge: 'Homeowner wanted a durable, energy-efficient roof that would complement the modern farmhouse aesthetic and withstand Texas weather extremes.',
      solution: 'Installed a custom-colored standing seam metal roof with enhanced insulation and reflective coating to reduce cooling costs.',
      results: [
        '50% reduction in cooling costs',
        'Withstood Category 3 hurricane winds',
        'Increased property value by 15%',
        'Zero maintenance required in first year'
      ],
      metrics: {
        projectDuration: '2 weeks',
        squareFootage: '3,200 sq ft',
        material: 'Standing Seam Metal',
        warranty: '50 years'
      }
    },
    {
      id: 3,
      title: 'Large-Scale Commercial Office Complex',
      location: 'Denver, CO',
      date: '2022',
      type: 'Commercial',
      image: 'https://images.unsplash.com/photo-1605808150359-68d7539b6af6',
      challenge: 'Installing metal roofing across multiple buildings while maintaining business operations and meeting strict environmental requirements.',
      solution: 'Coordinated phased installation across 5 buildings, using energy-efficient materials that qualified for LEED certification.',
      results: [
        'LEED Gold certification achieved',
        '40% reduction in energy costs',
        'Minimal disruption to business operations',
        'Completed on time and under budget'
      ],
      metrics: {
        projectDuration: '12 weeks',
        squareFootage: '45,000 sq ft',
        material: 'Standing Seam Metal',
        warranty: '50 years'
      }
    }
  ];

  return (
    <>
      <Helmet>
        <title>Case Studies | Quality Metal Roofing</title>
        <meta name="description" content="Detailed case studies showcasing our successful metal roofing projects and solutions." />
      </Helmet>
      <PageHeader 
        title="Case Studies" 
        subtitle="In-depth analysis of our successful metal roofing projects" 
        backgroundImage="https://images.unsplash.com/photo-1632759145351-1d592919f522" 
      />

      <section className="py-16 bg-white">
        <div className="container mx-auto px-4 md:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">
              Our <span className="text-primary">Success Stories</span>
            </h2>
            <p className="text-gray-600 max-w-3xl mx-auto">
              Explore detailed case studies of our metal roofing projects, from initial challenges to final results.
            </p>
          </div>

          <div className="space-y-16">
            {caseStudies.map((study) => (
              <div key={study.id} className="bg-white rounded-lg shadow-lg overflow-hidden">
                <div className="grid md:grid-cols-2 gap-0">
                  <div className="relative h-96 md:h-auto">
                    <Image 
                      src={study.image} 
                      alt={study.title} 
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="p-8">
                    <div className="flex flex-wrap gap-2 mb-4">
                      <span className="bg-primary text-white px-3 py-1 rounded-full text-sm font-medium">
                        {study.type}
                      </span>
                      <span className="bg-gray-100 text-gray-800 px-3 py-1 rounded-full text-sm">
                        {study.date}
                      </span>
                    </div>
                    <h3 className="text-2xl font-bold mb-4">{study.title}</h3>
                    <div className="flex items-center text-gray-600 mb-6">
                      <MapPinIcon size={18} className="mr-2" />
                      <span>{study.location}</span>
                    </div>

                    <div className="mb-6">
                      <h4 className="font-bold text-lg mb-2">The Challenge</h4>
                      <p className="text-gray-600">{study.challenge}</p>
                    </div>

                    <div className="mb-6">
                      <h4 className="font-bold text-lg mb-2">Our Solution</h4>
                      <p className="text-gray-600">{study.solution}</p>
                    </div>

                    <div className="mb-6">
                      <h4 className="font-bold text-lg mb-3">Results</h4>
                      <ul className="space-y-2">
                        {study.results.map((result, index) => (
                          <li key={index} className="flex items-start">
                            <CheckIcon size={20} className="text-primary mr-2 flex-shrink-0 mt-0.5" />
                            <span className="text-gray-600">{result}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="grid grid-cols-2 gap-4 pt-6 border-t border-gray-200">
                      <div>
                        <div className="flex items-center text-gray-500 mb-1">
                          <CalendarIcon size={16} className="mr-2" />
                          <span className="text-sm">Duration</span>
                        </div>
                        <p className="font-bold">{study.metrics.projectDuration}</p>
                      </div>
                      <div>
                        <div className="flex items-center text-gray-500 mb-1">
                          <BuildingIcon size={16} className="mr-2" />
                          <span className="text-sm">Size</span>
                        </div>
                        <p className="font-bold">{study.metrics.squareFootage}</p>
                      </div>
                      <div>
                        <div className="text-gray-500 mb-1 text-sm">Material</div>
                        <p className="font-bold">{study.metrics.material}</p>
                      </div>
                      <div>
                        <div className="text-gray-500 mb-1 text-sm">Warranty</div>
                        <p className="font-bold">{study.metrics.warranty}</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-gray-100">
        <div className="container mx-auto px-4 md:px-8 text-center">
          <h2 className="text-3xl font-bold mb-4">
            Ready to Start Your Project?
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto mb-8">
            Contact us today to discuss your metal roofing project and see how we can help you achieve similar results.
          </p>
          <Button to="/contact">Contact Us</Button>
        </div>
      </section>

      <CallToAction />
    </>
  );
};

