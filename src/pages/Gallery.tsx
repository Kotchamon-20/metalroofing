import React, { useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import { PageHeader } from '../components/ui/PageHeader';
import { CallToAction } from '../components/sections/CallToAction';
import { Button } from '../components/ui/Button';
import { Image } from '../components/ui/Image';
import { FilterIcon, XIcon } from 'lucide-react';

export const Gallery = () => {
  const [showFilters, setShowFilters] = useState(false);
  const [shingleType, setShingleType] = useState('All');
  const [color, setColor] = useState('All');
  
  const shingleTypes = ['All', 'Standing Seam', 'Metal Shingles', 'Slate Metal', 'Metal Shake', 'Copper'];
  const colors = ['All', 'Black', 'Charcoal Gray', 'Classic Green', 'Dawn Gray', 'Driftwood Cedar', 'Mill Finish', 'Regal Brown', 'Terracotta Red', 'Tudor Brown'];
  
  const projects = [{
    id: 1,
    title: 'Modern Farmhouse',
    shingleType: 'Standing Seam',
    color: 'Charcoal Gray',
    location: 'Austin, TX',
    image: 'https://images.unsplash.com/photo-1632759145351-1d592919f522',
    description: 'Standing seam metal roof installation on a modern farmhouse style home.'
  }, {
    id: 2,
    title: 'Corporate Headquarters',
    shingleType: 'Standing Seam',
    color: 'Black',
    location: 'Denver, CO',
    image: 'https://images.unsplash.com/photo-1605808150359-68d7539b6af6',
    description: 'Large-scale commercial project featuring a custom-colored standing seam roof.'
  }, {
    id: 3,
    title: 'Traditional Colonial',
    shingleType: 'Metal Shingles',
    color: 'Tudor Brown',
    location: 'Boston, MA',
    image: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c',
    description: 'Metal shingle installation that maintains the traditional aesthetic of this colonial home.'
  }, {
    id: 4,
    title: 'Luxury Mountain Retreat',
    shingleType: 'Copper',
    color: 'Mill Finish',
    location: 'Aspen, CO',
    image: 'https://images.unsplash.com/photo-1618090584176-7132b9911544',
    description: 'Premium copper roof installation on a luxury mountain home.'
  }, {
    id: 5,
    title: 'Historic Church Restoration',
    shingleType: 'Copper',
    color: 'Mill Finish',
    location: 'Charleston, SC',
    image: 'https://images.unsplash.com/photo-1575299899528-a8a3dbcebb6e',
    description: 'Careful restoration of a historic church roof using traditional copper techniques.'
  }, {
    id: 6,
    title: 'Contemporary Urban Home',
    shingleType: 'Standing Seam',
    color: 'Black',
    location: 'Seattle, WA',
    image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c',
    description: 'Sleek dark standing seam metal roof on a contemporary urban home.'
  }, {
    id: 7,
    title: 'Retail Shopping Center',
    shingleType: 'Metal Shingles',
    color: 'Regal Brown',
    location: 'Miami, FL',
    image: 'https://images.unsplash.com/photo-1605808394481-3d00fe3c1d14',
    description: 'Large retail center featuring durable metal shingles in a custom pattern.'
  }, {
    id: 8,
    title: 'Ranch Style Home',
    shingleType: 'Metal Shake',
    color: 'Driftwood Cedar',
    location: 'Phoenix, AZ',
    image: 'https://images.unsplash.com/photo-1622993215810-77e815a5fdb5',
    description: 'Energy-efficient metal shingle installation on a southwestern ranch-style home.'
  }, {
    id: 9,
    title: 'Office Complex',
    shingleType: 'Standing Seam',
    color: 'Dawn Gray',
    location: 'Chicago, IL',
    image: 'https://images.unsplash.com/photo-1605808150359-68d7539b6af6',
    description: 'Multi-building office complex with coordinated standing seam metal roofs.'
  }, {
    id: 10,
    title: 'Victorian Home',
    shingleType: 'Slate Metal',
    color: 'Classic Green',
    location: 'Portland, OR',
    image: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c',
    description: 'Elegant slate metal roofing on a restored Victorian home.'
  }, {
    id: 11,
    title: 'Modern Minimalist',
    shingleType: 'Standing Seam',
    color: 'Charcoal Gray',
    location: 'Los Angeles, CA',
    image: 'https://images.unsplash.com/photo-1632759145351-1d592919f522',
    description: 'Clean lines and modern design with standing seam metal roofing.'
  }, {
    id: 12,
    title: 'Coastal Home',
    shingleType: 'Metal Shingles',
    color: 'Terracotta Red',
    location: 'San Diego, CA',
    image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c',
    description: 'Beautiful terracotta metal shingles on a coastal home.'
  }];

  const filteredProjects = projects.filter(project => {
    const matchesShingleType = shingleType === 'All' || project.shingleType === shingleType;
    const matchesColor = color === 'All' || project.color === color;
    return matchesShingleType && matchesColor;
  });
  return <>
      <Helmet>
        <title>Project Gallery | MetalRoofPro</title>
        <meta name="description" content="Browse our gallery of completed metal roofing projects including residential and commercial installations." />
      </Helmet>
      <PageHeader title="Project Gallery" subtitle="Explore our portfolio of completed metal roofing installations" backgroundImage="https://images.unsplash.com/photo-1605808150359-68d7539b6af6" />
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4 md:px-8">
          <div className="flex flex-col lg:flex-row gap-8">
            {/* Filter Sidebar */}
            <div className="lg:w-64 flex-shrink-0">
              <div className="bg-gray-50 rounded-lg p-6 sticky top-4">
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-lg font-bold flex items-center">
                    <FilterIcon size={20} className="mr-2" />
                    Filter
                  </h3>
                  <button
                    className="lg:hidden text-gray-500 hover:text-gray-700"
                    onClick={() => setShowFilters(false)}
                  >
                    <XIcon size={20} />
                  </button>
                </div>

                {/* Shingle Type Filter */}
                <div className="mb-6">
                  <h4 className="font-bold mb-3 text-sm uppercase tracking-wide">Shingle Type</h4>
                  <div className="space-y-2">
                    {shingleTypes.map((type) => (
                      <label key={type} className="flex items-center cursor-pointer">
                        <input
                          type="radio"
                          name="shingleType"
                          value={type}
                          checked={shingleType === type}
                          onChange={(e) => setShingleType(e.target.value)}
                          className="mr-2 text-primary focus:ring-primary"
                        />
                        <span className="text-sm text-gray-700">{type}</span>
                      </label>
                    ))}
                  </div>
                </div>

                {/* Color Filter */}
                <div className="mb-6">
                  <h4 className="font-bold mb-3 text-sm uppercase tracking-wide">Color</h4>
                  <div className="space-y-2">
                    {colors.map((col) => (
                      <label key={col} className="flex items-center cursor-pointer">
                        <input
                          type="radio"
                          name="color"
                          value={col}
                          checked={color === col}
                          onChange={(e) => setColor(e.target.value)}
                          className="mr-2 text-primary focus:ring-primary"
                        />
                        <span className="text-sm text-gray-700">{col}</span>
                      </label>
                    ))}
                  </div>
                </div>

                <button
                  className="w-full bg-primary hover:bg-primary-hover text-white py-2 px-4 rounded font-medium transition-colors"
                  onClick={() => {
                    setShingleType('All');
                    setColor('All');
                  }}
                >
                  Reset Filters
                </button>
              </div>
            </div>

            {/* Projects Grid */}
            <div className="flex-1">
              {/* Mobile Filter Toggle */}
              <div className="lg:hidden mb-6">
                <button
                  className="flex items-center bg-gray-100 hover:bg-gray-200 px-4 py-2 rounded-lg transition-colors"
                  onClick={() => setShowFilters(!showFilters)}
                >
                  <FilterIcon size={20} className="mr-2" />
                  <span>Filter</span>
                </button>
              </div>

              {/* Mobile Filter Sidebar */}
              {showFilters && (
                <div className="lg:hidden fixed inset-0 bg-black bg-opacity-50 z-50 flex items-start justify-end">
                  <div className="bg-white w-64 h-full overflow-y-auto p-6">
                    <div className="flex items-center justify-between mb-6">
                      <h3 className="text-lg font-bold">Filter</h3>
                      <button
                        className="text-gray-500 hover:text-gray-700"
                        onClick={() => setShowFilters(false)}
                      >
                        <XIcon size={20} />
                      </button>
                    </div>
                    <div className="mb-6">
                      <h4 className="font-bold mb-3 text-sm uppercase tracking-wide">Shingle Type</h4>
                      <div className="space-y-2">
                        {shingleTypes.map((type) => (
                          <label key={type} className="flex items-center cursor-pointer">
                            <input
                              type="radio"
                              name="shingleType"
                              value={type}
                              checked={shingleType === type}
                              onChange={(e) => setShingleType(e.target.value)}
                              className="mr-2 text-primary focus:ring-primary"
                            />
                            <span className="text-sm text-gray-700">{type}</span>
                          </label>
                        ))}
                      </div>
                    </div>
                    <div className="mb-6">
                      <h4 className="font-bold mb-3 text-sm uppercase tracking-wide">Color</h4>
                      <div className="space-y-2">
                        {colors.map((col) => (
                          <label key={col} className="flex items-center cursor-pointer">
                            <input
                              type="radio"
                              name="color"
                              value={col}
                              checked={color === col}
                              onChange={(e) => setColor(e.target.value)}
                              className="mr-2 text-primary focus:ring-primary"
                            />
                            <span className="text-sm text-gray-700">{col}</span>
                          </label>
                        ))}
                      </div>
                    </div>
                    <button
                      className="w-full bg-primary hover:bg-primary-hover text-white py-2 px-4 rounded font-medium transition-colors"
                      onClick={() => {
                        setShingleType('All');
                        setColor('All');
                        setShowFilters(false);
                      }}
                    >
                      Done
                    </button>
                  </div>
                </div>
              )}

              {/* Projects Grid */}
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredProjects.map((project) => (
                  <Link
                    key={project.id}
                    to={`/gallery/${project.id}`}
                    className="group bg-white rounded-lg overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300"
                  >
                    <div className="relative h-64 overflow-hidden">
                      <Image
                        src={project.image}
                        alt={project.title}
                        className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
                    </div>
                    <div className="p-4">
                      <p className="text-gray-600 text-sm font-medium mb-2">
                        {project.location}
                      </p>
                      <div className="flex items-center justify-between">
                        <span className="text-primary font-medium text-sm group-hover:underline">
                          View Project
                        </span>
                        <svg
                          className="w-5 h-5 text-primary transform group-hover:translate-x-1 transition-transform"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M9 5l7 7-7 7"
                          />
                        </svg>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>

              {/* View More Projects Button */}
              {filteredProjects.length > 0 && (
                <div className="mt-12 text-center">
                  <Button to="/gallery" variant="outline" size="lg">
                    View More Projects
                  </Button>
                </div>
              )}

              {/* No Results Message */}
              {filteredProjects.length === 0 && (
                <div className="text-center py-12">
                  <p className="text-gray-600 text-lg mb-4">No projects found matching your filters.</p>
                  <Button
                    onClick={() => {
                      setShingleType('All');
                      setColor('All');
                    }}
                    variant="outline"
                  >
                    Clear Filters
                  </Button>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>
      <CallToAction />
    </>;
};