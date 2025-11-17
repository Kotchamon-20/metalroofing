import React from 'react';
import { Helmet } from 'react-helmet-async';
import { PageHeader } from '../components/ui/PageHeader';
import { CallToAction } from '../components/sections/CallToAction';
import { Button } from '../components/ui/Button';
import { Image } from '../components/ui/Image';
import { CheckIcon, XIcon } from 'lucide-react';
export const Products = () => {
  const products = [{
    id: 'standing-seam',
    name: 'Standing Seam Metal Roofing',
    image: 'https://images.unsplash.com/photo-1632759145351-1d592919f522',
    description: 'Our premium standing seam metal roofs offer a sleek, modern look with concealed fasteners for a clean appearance. These roofs provide superior weather protection and are ideal for both residential and commercial applications.',
    features: ['50+ year lifespan', 'Hidden fasteners for clean look', 'Variety of color options', 'Weather tight seams', 'Energy efficient', 'Low maintenance'],
    applications: ['Residential', 'Commercial', 'Architectural']
  }, {
    id: 'metal-shake',
    name: 'Metal Shake Roofing',
    image: 'https://images.unsplash.com/photo-1575299899528-a8a3dbcebb6e',
    description: 'Metal shake roofing combines the classic, rustic appearance of traditional wood shakes with the superior durability and fire resistance of metal. These interlocking panels provide excellent protection while maintaining the authentic shake aesthetic.',
    features: ['50+ year lifespan', 'Authentic shake appearance', 'Fire resistant Class A', 'Interlocking panels', 'Impact resistant', 'Multiple color options'],
    applications: ['Residential', 'Historic', 'Rustic', 'Renovation']
  }, {
    id: 'slate-metal',
    name: 'Slate Metal Roofing',
    image: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c',
    description: 'Slate metal roofing replicates the elegant, timeless look of natural slate at a fraction of the weight and cost. These premium panels offer the sophisticated appearance of slate with the durability and low maintenance of metal.',
    features: ['50+ year lifespan', 'Authentic slate appearance', 'Lightweight design', 'Weather resistant', 'Low maintenance', 'Premium aesthetic'],
    applications: ['Luxury Homes', 'Historic', 'Residential', 'Architectural']
  }];
  const comparisonTable = {
    headers: ['Feature', 'Standing Seam', 'Metal Shake', 'Slate Metal'],
    rows: [{
      feature: 'Lifespan',
      values: ['50+ years', '50+ years', '50+ years']
    }, {
      feature: 'Cost',
      values: ['$$$', '$$$', '$$$$']
    }, {
      feature: 'Maintenance',
      values: ['Very Low', 'Very Low', 'Very Low']
    }, {
      feature: 'Wind Resistance',
      values: ['Excellent', 'Excellent', 'Excellent']
    }, {
      feature: 'Fire Resistance',
      values: ['Class A', 'Class A', 'Class A']
    }, {
      feature: 'Energy Efficiency',
      values: ['Excellent', 'Excellent', 'Excellent']
    }, {
      feature: 'Aesthetic Style',
      values: ['Modern', 'Rustic/Traditional', 'Premium/Classic']
    }]
  };
  return <>
      <Helmet>
        <title>Metal Roofing Products | MetalRoofPro</title>
        <meta name="description" content="Explore our premium metal roofing products including standing seam, metal shingles, corrugated panels, and copper roofing solutions." />
      </Helmet>
      <PageHeader title="Our Metal Roofing Products" subtitle="Discover our range of premium metal roofing solutions for every home and budget" backgroundImage="https://images.unsplash.com/photo-1605808150359-68d7539b6af6" />
      {/* Product Showcase */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4 md:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">
              Premium Metal Roofing{' '}
              <span className="text-primary">Solutions</span>
            </h2>
            <p className="text-gray-600 max-w-3xl mx-auto">
              We offer a variety of metal roofing options to suit any
              architectural style, budget, and performance requirement.
            </p>
          </div>
          <div className="space-y-16">
            {products.map((product, index) => <div key={product.id} id={product.id} className={`grid md:grid-cols-2 gap-8 items-center scroll-mt-20 ${index % 2 === 1 ? 'md:flex-row-reverse' : ''}`}>
                <div className={`${index % 2 === 1 ? 'md:order-2' : ''}`}>
                  <Image src={product.image} alt={product.name} className="rounded-lg shadow-lg w-full h-auto object-cover" style={{
                maxHeight: '400px'
              }} />
                </div>
                <div className={`${index % 2 === 1 ? 'md:order-1' : ''}`}>
                  <h3 className="text-2xl font-bold mb-4">{product.name}</h3>
                  <p className="text-gray-600 mb-6">{product.description}</p>
                  <div className="mb-6">
                    <h4 className="font-bold mb-3">Key Features:</h4>
                    <ul className="grid grid-cols-1 md:grid-cols-2 gap-2">
                      {product.features.map((feature, i) => <li key={i} className="flex items-center">
                          <CheckIcon size={16} className="text-primary mr-2 flex-shrink-0" />
                          <span>{feature}</span>
                        </li>)}
                    </ul>
                  </div>
                  <div className="mb-6">
                    <h4 className="font-bold mb-2">Ideal For:</h4>
                    <div className="flex flex-wrap gap-2">
                      {product.applications.map((app, i) => <span key={i} className="bg-gray-100 text-gray-800 px-3 py-1 rounded-full text-sm">
                          {app}
                        </span>)}
                    </div>
                  </div>
                  <Button to="/quote">Get a Quote</Button>
                </div>
              </div>)}
          </div>
        </div>
      </section>
      {/* Product Comparison */}
      <section className="py-16 bg-gray-100">
        <div className="container mx-auto px-4 md:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Product Comparison</h2>
            <p className="text-gray-600 max-w-3xl mx-auto">
              Compare our metal roofing options to find the perfect solution for
              your home.
            </p>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full bg-white rounded-lg shadow-lg">
              <thead>
                <tr>
                  {comparisonTable.headers.map((header, i) => <th key={i} className={`py-4 px-6 text-left ${i === 0 ? 'bg-secondary text-white' : 'bg-gray-100'}`}>
                      {header}
                    </th>)}
                </tr>
              </thead>
              <tbody>
                {comparisonTable.rows.map((row, rowIndex) => <tr key={rowIndex} className={rowIndex % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
                    <td className="py-4 px-6 font-medium">{row.feature}</td>
                    {row.values.map((value, i) => <td key={i} className="py-4 px-6">
                        {value}
                      </td>)}
                  </tr>)}
              </tbody>
            </table>
          </div>
          <div className="mt-8 text-center">
            <p className="text-gray-600 mb-6">
              Not sure which option is right for your home? Our experts can help
              you choose the perfect metal roofing solution.
            </p>
            <Button to="/contact">Contact Our Experts</Button>
          </div>
        </div>
      </section>
      {/* Installation Process */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4 md:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">
              Our Installation Process
            </h2>
            <p className="text-gray-600 max-w-3xl mx-auto">
              We follow a meticulous process to ensure your new metal roof is
              installed with precision and care.
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="bg-primary text-white rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4 text-xl font-bold">
                1
              </div>
              <h3 className="text-xl font-bold mb-2">Consultation</h3>
              <p className="text-gray-600">
                We assess your needs, discuss options, and provide a detailed
                quote.
              </p>
            </div>
            <div className="text-center">
              <div className="bg-primary text-white rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4 text-xl font-bold">
                2
              </div>
              <h3 className="text-xl font-bold mb-2">Preparation</h3>
              <p className="text-gray-600">
                We prepare your roof surface and ensure proper measurements.
              </p>
            </div>
            <div className="text-center">
              <div className="bg-primary text-white rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4 text-xl font-bold">
                3
              </div>
              <h3 className="text-xl font-bold mb-2">Installation</h3>
              <p className="text-gray-600">
                Our expert team installs your new metal roof with precision.
              </p>
            </div>
            <div className="text-center">
              <div className="bg-primary text-white rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4 text-xl font-bold">
                4
              </div>
              <h3 className="text-xl font-bold mb-2">Final Inspection</h3>
              <p className="text-gray-600">
                We conduct a thorough inspection and ensure your complete
                satisfaction.
              </p>
            </div>
          </div>
        </div>
      </section>
      <CallToAction />
    </>;
};