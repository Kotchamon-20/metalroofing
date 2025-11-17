import React from 'react';
import { Helmet } from 'react-helmet-async';
import { useParams, Link } from 'react-router-dom';
import { PageHeader } from '../components/ui/PageHeader';
import { CallToAction } from '../components/sections/CallToAction';
import { Button } from '../components/ui/Button';
import { Image } from '../components/ui/Image';
import { ArrowLeftIcon, MapPinIcon, CheckIcon } from 'lucide-react';

// This would typically come from an API or database
const projectsData: { [key: number]: any } = {
  1: {
    id: 1,
    title: 'Modern Farmhouse',
    shingleType: 'Standing Seam',
    color: 'Charcoal Gray',
    location: 'Austin, TX',
    image: 'https://images.unsplash.com/photo-1632759145351-1d592919f522',
    description: 'Standing seam metal roof installation on a modern farmhouse style home.',
    features: ['Lifetime Warranty', 'Wind Rating: Up to 165 MPH', 'Fire Rating: Class A', 'Hail Rating: Class IV'],
    beforeImage: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c',
    afterImage: 'https://images.unsplash.com/photo-1632759145351-1d592919f522',
    completionDate: 'January 2023',
    projectDuration: '2 weeks',
    squareFootage: '3,200 sq ft'
  },
  2: {
    id: 2,
    title: 'Corporate Headquarters',
    shingleType: 'Standing Seam',
    color: 'Black',
    location: 'Denver, CO',
    image: 'https://images.unsplash.com/photo-1605808150359-68d7539b6af6',
    description: 'Large-scale commercial project featuring a custom-colored standing seam roof.',
    features: ['Lifetime Warranty', 'Wind Rating: Up to 165 MPH', 'Fire Rating: Class A', 'Hail Rating: Class IV'],
    beforeImage: 'https://images.unsplash.com/photo-1605808394481-3d00fe3c1d14',
    afterImage: 'https://images.unsplash.com/photo-1605808150359-68d7539b6af6',
    completionDate: 'March 2023',
    projectDuration: '4 weeks',
    squareFootage: '12,500 sq ft'
  },
  3: {
    id: 3,
    title: 'Traditional Colonial',
    shingleType: 'Metal Shingles',
    color: 'Tudor Brown',
    location: 'Boston, MA',
    image: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c',
    description: 'Metal shingle installation that maintains the traditional aesthetic of this colonial home.',
    features: ['Lifetime Warranty', 'Wind Rating: Up to 165 MPH', 'Fire Rating: Class A', 'Hail Rating: Class IV'],
    beforeImage: 'https://images.unsplash.com/photo-1575299899528-a8a3dbcebb6e',
    afterImage: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c',
    completionDate: 'February 2023',
    projectDuration: '2 weeks',
    squareFootage: '2,800 sq ft'
  },
  4: {
    id: 4,
    title: 'Luxury Mountain Retreat',
    shingleType: 'Copper',
    color: 'Mill Finish',
    location: 'Aspen, CO',
    image: 'https://images.unsplash.com/photo-1618090584176-7132b9911544',
    description: 'Premium copper roof installation on a luxury mountain home.',
    features: ['Lifetime Warranty', 'Wind Rating: Up to 165 MPH', 'Fire Rating: Class A', 'Hail Rating: Class IV'],
    beforeImage: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c',
    afterImage: 'https://images.unsplash.com/photo-1618090584176-7132b9911544',
    completionDate: 'April 2023',
    projectDuration: '3 weeks',
    squareFootage: '4,500 sq ft'
  },
  5: {
    id: 5,
    title: 'Historic Church Restoration',
    shingleType: 'Copper',
    color: 'Mill Finish',
    location: 'Charleston, SC',
    image: 'https://images.unsplash.com/photo-1575299899528-a8a3dbcebb6e',
    description: 'Careful restoration of a historic church roof using traditional copper techniques.',
    features: ['Lifetime Warranty', 'Wind Rating: Up to 165 MPH', 'Fire Rating: Class A', 'Hail Rating: Class IV'],
    beforeImage: 'https://images.unsplash.com/photo-1605808394481-3d00fe3c1d14',
    afterImage: 'https://images.unsplash.com/photo-1575299899528-a8a3dbcebb6e',
    completionDate: 'May 2023',
    projectDuration: '6 weeks',
    squareFootage: '8,500 sq ft'
  },
  6: {
    id: 6,
    title: 'Contemporary Urban Home',
    shingleType: 'Standing Seam',
    color: 'Black',
    location: 'Seattle, WA',
    image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c',
    description: 'Sleek dark standing seam metal roof on a contemporary urban home.',
    features: ['Lifetime Warranty', 'Wind Rating: Up to 165 MPH', 'Fire Rating: Class A', 'Hail Rating: Class IV'],
    beforeImage: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c',
    afterImage: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c',
    completionDate: 'June 2023',
    projectDuration: '2 weeks',
    squareFootage: '3,600 sq ft'
  },
  7: {
    id: 7,
    title: 'Retail Shopping Center',
    shingleType: 'Metal Shingles',
    color: 'Regal Brown',
    location: 'Miami, FL',
    image: 'https://images.unsplash.com/photo-1605808394481-3d00fe3c1d14',
    description: 'Large retail center featuring durable metal shingles in a custom pattern.',
    features: ['Lifetime Warranty', 'Wind Rating: Up to 165 MPH', 'Fire Rating: Class A', 'Hail Rating: Class IV'],
    beforeImage: 'https://images.unsplash.com/photo-1605808150359-68d7539b6af6',
    afterImage: 'https://images.unsplash.com/photo-1605808394481-3d00fe3c1d14',
    completionDate: 'July 2023',
    projectDuration: '5 weeks',
    squareFootage: '15,000 sq ft'
  },
  8: {
    id: 8,
    title: 'Ranch Style Home',
    shingleType: 'Metal Shake',
    color: 'Driftwood Cedar',
    location: 'Phoenix, AZ',
    image: 'https://images.unsplash.com/photo-1622993215810-77e815a5fdb5',
    description: 'Energy-efficient metal shingle installation on a southwestern ranch-style home.',
    features: ['Lifetime Warranty', 'Wind Rating: Up to 165 MPH', 'Fire Rating: Class A', 'Hail Rating: Class IV'],
    beforeImage: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c',
    afterImage: 'https://images.unsplash.com/photo-1622993215810-77e815a5fdb5',
    completionDate: 'August 2023',
    projectDuration: '2 weeks',
    squareFootage: '3,000 sq ft'
  },
  9: {
    id: 9,
    title: 'Office Complex',
    shingleType: 'Standing Seam',
    color: 'Dawn Gray',
    location: 'Chicago, IL',
    image: 'https://images.unsplash.com/photo-1605808150359-68d7539b6af6',
    description: 'Multi-building office complex with coordinated standing seam metal roofs.',
    features: ['Lifetime Warranty', 'Wind Rating: Up to 165 MPH', 'Fire Rating: Class A', 'Hail Rating: Class IV'],
    beforeImage: 'https://images.unsplash.com/photo-1605808394481-3d00fe3c1d14',
    afterImage: 'https://images.unsplash.com/photo-1605808150359-68d7539b6af6',
    completionDate: 'September 2023',
    projectDuration: '8 weeks',
    squareFootage: '25,000 sq ft'
  },
  10: {
    id: 10,
    title: 'Victorian Home',
    shingleType: 'Slate Metal',
    color: 'Classic Green',
    location: 'Portland, OR',
    image: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c',
    description: 'Elegant slate metal roofing on a restored Victorian home.',
    features: ['Lifetime Warranty', 'Wind Rating: Up to 165 MPH', 'Fire Rating: Class A', 'Hail Rating: Class IV'],
    beforeImage: 'https://images.unsplash.com/photo-1575299899528-a8a3dbcebb6e',
    afterImage: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c',
    completionDate: 'October 2023',
    projectDuration: '3 weeks',
    squareFootage: '3,500 sq ft'
  },
  11: {
    id: 11,
    title: 'Modern Minimalist',
    shingleType: 'Standing Seam',
    color: 'Charcoal Gray',
    location: 'Los Angeles, CA',
    image: 'https://images.unsplash.com/photo-1632759145351-1d592919f522',
    description: 'Clean lines and modern design with standing seam metal roofing.',
    features: ['Lifetime Warranty', 'Wind Rating: Up to 165 MPH', 'Fire Rating: Class A', 'Hail Rating: Class IV'],
    beforeImage: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c',
    afterImage: 'https://images.unsplash.com/photo-1632759145351-1d592919f522',
    completionDate: 'November 2023',
    projectDuration: '2 weeks',
    squareFootage: '2,900 sq ft'
  },
  12: {
    id: 12,
    title: 'Coastal Home',
    shingleType: 'Metal Shingles',
    color: 'Terracotta Red',
    location: 'San Diego, CA',
    image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c',
    description: 'Beautiful terracotta metal shingles on a coastal home.',
    features: ['Lifetime Warranty', 'Wind Rating: Up to 165 MPH', 'Fire Rating: Class A', 'Hail Rating: Class IV'],
    beforeImage: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c',
    afterImage: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c',
    completionDate: 'December 2023',
    projectDuration: '2 weeks',
    squareFootage: '3,100 sq ft'
  }
};

export const ProjectDetail = () => {
  const { id } = useParams<{ id: string }>();
  const project = id ? projectsData[parseInt(id)] : null;

  if (!project) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-3xl font-bold mb-4">Project Not Found</h1>
          <p className="text-gray-600 mb-6">The project you're looking for doesn't exist.</p>
          <Button to="/gallery">Back to Gallery</Button>
        </div>
      </div>
    );
  }

  return (
    <>
      <Helmet>
        <title>{project.title} | Project Gallery</title>
        <meta name="description" content={project.description} />
      </Helmet>
      
      <PageHeader 
        title={project.title} 
        subtitle={project.location} 
        backgroundImage={project.image} 
      />

      <section className="py-16 bg-white">
        <div className="container mx-auto px-4 md:px-8">
          <Link
            to="/gallery"
            className="inline-flex items-center text-primary hover:text-primary-hover mb-8 transition-colors"
          >
            <ArrowLeftIcon size={20} className="mr-2" />
            Back to Gallery
          </Link>

          <div className="grid lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2">
              <div className="mb-8">
                <Image
                  src={project.image}
                  alt={project.title}
                  className="w-full h-auto rounded-lg shadow-lg"
                />
              </div>

              {/* Before & After */}
              <div className="mb-8">
                <h2 className="text-2xl font-bold mb-6">Before & After</h2>
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <div className="bg-red-500 text-white px-3 py-1 rounded-t-lg text-sm font-bold inline-block mb-2">
                      BEFORE
                    </div>
                    <Image
                      src={project.beforeImage}
                      alt={`${project.title} before`}
                      className="w-full h-64 object-cover rounded-lg shadow-lg"
                    />
                  </div>
                  <div>
                    <div className="bg-green-500 text-white px-3 py-1 rounded-t-lg text-sm font-bold inline-block mb-2">
                      AFTER
                    </div>
                    <Image
                      src={project.afterImage}
                      alt={`${project.title} after`}
                      className="w-full h-64 object-cover rounded-lg shadow-lg"
                    />
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-1">
              <div className="bg-gray-50 rounded-lg p-6 sticky top-4">
                <h3 className="text-xl font-bold mb-4">Project Details</h3>
                
                <div className="space-y-4 mb-6">
                  <div>
                    <p className="text-sm text-gray-600 mb-1">Location</p>
                    <div className="flex items-center">
                      <MapPinIcon size={16} className="text-primary mr-2" />
                      <p className="font-medium">{project.location}</p>
                    </div>
                  </div>
                  
                  <div>
                    <p className="text-sm text-gray-600 mb-1">Shingle Type</p>
                    <p className="font-medium">{project.shingleType}</p>
                  </div>
                  
                  <div>
                    <p className="text-sm text-gray-600 mb-1">Color</p>
                    <p className="font-medium">{project.color}</p>
                  </div>
                  
                  <div>
                    <p className="text-sm text-gray-600 mb-1">Completion Date</p>
                    <p className="font-medium">{project.completionDate}</p>
                  </div>
                  
                  <div>
                    <p className="text-sm text-gray-600 mb-1">Project Duration</p>
                    <p className="font-medium">{project.projectDuration}</p>
                  </div>
                  
                  <div>
                    <p className="text-sm text-gray-600 mb-1">Square Footage</p>
                    <p className="font-medium">{project.squareFootage}</p>
                  </div>
                </div>

                <div className="border-t border-gray-200 pt-4">
                  <h4 className="font-bold mb-3">Roof Features</h4>
                  <ul className="space-y-2">
                    {project.features.map((feature: string, index: number) => (
                      <li key={index} className="flex items-start">
                        <CheckIcon size={16} className="text-primary mr-2 flex-shrink-0 mt-0.5" />
                        <span className="text-sm text-gray-700">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6">
                  <Button to="/estimates" className="w-full" size="lg">
                    Get a Free Estimate
                  </Button>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-12">
            <h2 className="text-2xl font-bold mb-4">Project Description</h2>
            <p className="text-gray-600 leading-relaxed">{project.description}</p>
          </div>
        </div>
      </section>

      <CallToAction />
    </>
  );
};

