import React from 'react';
import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import { PageHeader } from '../components/ui/PageHeader';
import { CallToAction } from '../components/sections/CallToAction';
import { Button } from '../components/ui/Button';
import { Image } from '../components/ui/Image';
import { BookOpenIcon, FileTextIcon, ImageIcon, FileIcon, VideoIcon } from 'lucide-react';

export const OurWork = () => {
  const workCategories = [
    {
      id: 'blogs',
      title: 'Blogs',
      description: 'Expert advice, guides, and insights about metal roofing',
      icon: <BookOpenIcon size={48} className="text-primary" />,
      link: '/blog',
      image: 'https://images.unsplash.com/photo-1605808150359-68d7539b6af6',
      count: '15+ Articles'
    },
    {
      id: 'case-studies',
      title: 'Case Studies',
      description: 'Detailed analysis of our successful projects',
      icon: <FileTextIcon size={48} className="text-primary" />,
      link: '/case-studies',
      image: 'https://images.unsplash.com/photo-1632759145351-1d592919f522',
      count: '20+ Studies'
    },
    {
      id: 'gallery',
      title: 'Project Gallery',
      description: 'Visual showcase of our completed installations',
      icon: <ImageIcon size={48} className="text-primary" />,
      link: '/gallery',
      image: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c',
      count: '100+ Projects'
    },
    {
      id: 'job-stories',
      title: 'Job Stories',
      description: 'Real stories from our installation projects',
      icon: <FileIcon size={48} className="text-primary" />,
      link: '/job-stories',
      image: 'https://images.unsplash.com/photo-1575299899528-a8a3dbcebb6e',
      count: '50+ Stories'
    },
    {
      id: 'videos',
      title: 'Videos',
      description: 'Watch our installations and learn about metal roofing',
      icon: <VideoIcon size={48} className="text-primary" />,
      link: '/videos',
      image: 'https://images.unsplash.com/photo-1618090584176-7132b9911544',
      count: '30+ Videos'
    }
  ];

  return (
    <>
      <Helmet>
        <title>Our Work | Quality Metal Roofing</title>
        <meta name="description" content="Explore our portfolio including blogs, case studies, project gallery, job stories, and videos showcasing our metal roofing expertise." />
      </Helmet>
      <PageHeader 
        title="Our Work" 
        subtitle="Explore our portfolio of projects, insights, and expertise" 
        backgroundImage="https://images.unsplash.com/photo-1605808150359-68d7539b6af6" 
      />
      
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4 md:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">
              Explore Our <span className="text-primary">Work</span>
            </h2>
            <p className="text-gray-600 max-w-3xl mx-auto">
              From detailed case studies to stunning project galleries, discover the quality and expertise we bring to every metal roofing project.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {workCategories.map((category) => (
              <Link
                key={category.id}
                to={category.link}
                className="group bg-white rounded-lg overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2"
              >
                <div className="relative h-48 overflow-hidden">
                  <Image 
                    src={category.image} 
                    alt={category.title} 
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                  <div className="absolute bottom-4 left-4 right-4">
                    <div className="bg-white/90 backdrop-blur-sm rounded-lg p-3 flex items-center justify-between">
                      <div className="flex items-center space-x-3">
                        <div className="bg-primary/10 p-2 rounded-lg">
                          {category.icon}
                        </div>
                        <div>
                          <h3 className="font-bold text-lg">{category.title}</h3>
                          <p className="text-sm text-gray-600">{category.count}</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="p-6">
                  <p className="text-gray-600">{category.description}</p>
                  <div className="mt-4 flex items-center text-primary font-medium group-hover:underline">
                    View {category.title}
                    <svg className="w-5 h-5 ml-2 transform group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <CallToAction />
    </>
  );
};

