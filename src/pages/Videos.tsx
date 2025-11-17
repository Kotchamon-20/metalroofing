import React from 'react';
import { Helmet } from 'react-helmet-async';
import { PageHeader } from '../components/ui/PageHeader';
import { CallToAction } from '../components/sections/CallToAction';
import { Button } from '../components/ui/Button';
import { Image } from '../components/ui/Image';
import { PlayIcon, ClockIcon, EyeIcon } from 'lucide-react';

export const Videos = () => {
  const videoCategories = [
    {
      id: 'installations',
      title: 'Installation Videos',
      description: 'Watch our expert team install metal roofs'
    },
    {
      id: 'educational',
      title: 'Educational Content',
      description: 'Learn about metal roofing benefits and options'
    },
    {
      id: 'testimonials',
      title: 'Customer Testimonials',
      description: 'Hear directly from satisfied customers'
    },
    {
      id: 'before-after',
      title: 'Before & After',
      description: 'See the transformation of completed projects'
    }
  ];

  const videos = [
    {
      id: 1,
      title: 'Standing Seam Metal Roof Installation - Complete Process',
      category: 'installations',
      thumbnail: 'https://images.unsplash.com/photo-1632759145351-1d592919f522',
      duration: '12:45',
      views: '15.2K',
      description: 'Watch our team install a complete standing seam metal roof from start to finish.'
    },
    {
      id: 2,
      title: 'Metal Roofing vs. Asphalt Shingles: Which is Better?',
      category: 'educational',
      thumbnail: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c',
      duration: '8:30',
      views: '28.5K',
      description: 'A comprehensive comparison of metal roofing and traditional asphalt shingles.'
    },
    {
      id: 3,
      title: 'Customer Testimonial: The Martinez Family Story',
      category: 'testimonials',
      thumbnail: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c',
      duration: '5:15',
      views: '9.8K',
      description: 'Hear how a metal roof protected this family\'s home during a major hurricane.'
    },
    {
      id: 4,
      title: 'Historic Church Roof Restoration - Time Lapse',
      category: 'before-after',
      thumbnail: 'https://images.unsplash.com/photo-1575299899528-a8a3dbcebb6e',
      duration: '3:20',
      views: '22.1K',
      description: 'Watch the complete restoration of a 150-year-old church roof in time-lapse.'
    },
    {
      id: 5,
      title: 'Energy Efficiency Benefits of Metal Roofing',
      category: 'educational',
      thumbnail: 'https://images.unsplash.com/photo-1605808150359-68d7539b6af6',
      duration: '6:45',
      views: '18.7K',
      description: 'Learn how metal roofing can reduce your energy costs and carbon footprint.'
    },
    {
      id: 6,
      title: 'Metal Shingle Installation on Traditional Home',
      category: 'installations',
      thumbnail: 'https://images.unsplash.com/photo-1618090584176-7132b9911544',
      duration: '10:30',
      views: '12.4K',
      description: 'See how metal shingles maintain traditional aesthetics with modern durability.'
    },
    {
      id: 7,
      title: 'Before & After: Modern Farmhouse Transformation',
      category: 'before-after',
      thumbnail: 'https://images.unsplash.com/photo-1632759145351-1d592919f522',
      duration: '4:50',
      views: '31.2K',
      description: 'The dramatic transformation of a farmhouse with a new metal roof.'
    },
    {
      id: 8,
      title: 'Maintenance Tips for Metal Roofs',
      category: 'educational',
      thumbnail: 'https://images.unsplash.com/photo-1605808394481-3d00fe3c1d14',
      duration: '7:15',
      views: '14.9K',
      description: 'Simple maintenance tips to keep your metal roof in perfect condition.'
    },
    {
      id: 9,
      title: 'Customer Success: Energy Savings Story',
      category: 'testimonials',
      thumbnail: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c',
      duration: '6:00',
      views: '11.3K',
      description: 'A homeowner shares how their metal roof reduced energy costs by 50%.'
    }
  ];

  const [selectedCategory, setSelectedCategory] = React.useState<string | null>(null);

  const filteredVideos = selectedCategory 
    ? videos.filter(v => v.category === selectedCategory)
    : videos;

  return (
    <>
      <Helmet>
        <title>Videos | Quality Metal Roofing</title>
        <meta name="description" content="Watch our installation videos, educational content, customer testimonials, and before & after transformations." />
      </Helmet>
      <PageHeader 
        title="Videos" 
        subtitle="Watch our installations, learn about metal roofing, and see customer stories" 
        backgroundImage="https://images.unsplash.com/photo-1605808150359-68d7539b6af6" 
      />

      <section className="py-16 bg-white">
        <div className="container mx-auto px-4 md:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">
              Our <span className="text-primary">Video Library</span>
            </h2>
            <p className="text-gray-600 max-w-3xl mx-auto">
              Explore our collection of installation videos, educational content, customer testimonials, and project transformations.
            </p>
          </div>

          {/* Category Filter */}
          <div className="flex flex-wrap justify-center gap-3 mb-12">
            <button
              onClick={() => setSelectedCategory(null)}
              className={`px-6 py-2 rounded-full transition-colors ${
                selectedCategory === null
                  ? 'bg-primary text-white'
                  : 'bg-gray-100 text-gray-800 hover:bg-gray-200'
              }`}
            >
              All Videos
            </button>
            {videoCategories.map((category) => (
              <button
                key={category.id}
                onClick={() => setSelectedCategory(category.id)}
                className={`px-6 py-2 rounded-full transition-colors ${
                  selectedCategory === category.id
                    ? 'bg-primary text-white'
                    : 'bg-gray-100 text-gray-800 hover:bg-gray-200'
                }`}
              >
                {category.title}
              </button>
            ))}
          </div>

          {/* Video Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredVideos.map((video) => (
              <div
                key={video.id}
                className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-shadow cursor-pointer group"
              >
                <div className="relative h-48 overflow-hidden">
                  <Image
                    src={video.thumbnail}
                    alt={video.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-black/40 group-hover:bg-black/30 transition-colors flex items-center justify-center">
                    <div className="bg-white/90 rounded-full p-4 transform group-hover:scale-110 transition-transform">
                      <PlayIcon size={32} className="text-primary ml-1" />
                    </div>
                  </div>
                  <div className="absolute bottom-2 right-2 bg-black/70 text-white px-2 py-1 rounded text-sm flex items-center">
                    <ClockIcon size={14} className="mr-1" />
                    {video.duration}
                  </div>
                </div>
                <div className="p-6">
                  <div className="flex items-center text-sm text-gray-500 mb-2">
                    <EyeIcon size={16} className="mr-1" />
                    <span>{video.views} views</span>
                  </div>
                  <h3 className="text-lg font-bold mb-2 line-clamp-2">{video.title}</h3>
                  <p className="text-gray-600 text-sm line-clamp-2">{video.description}</p>
                  <button className="mt-4 text-primary font-medium hover:underline flex items-center">
                    Watch Video
                    <svg className="w-4 h-4 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-gray-100">
        <div className="container mx-auto px-4 md:px-8 text-center">
          <h2 className="text-3xl font-bold mb-4">
            Subscribe to Our Channel
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto mb-8">
            Stay updated with our latest installation videos, tips, and customer stories by subscribing to our YouTube channel.
          </p>
          <Button to="/contact">Contact Us</Button>
        </div>
      </section>

      <CallToAction />
    </>
  );
};

