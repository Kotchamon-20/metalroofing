import React from 'react';
import { Helmet } from 'react-helmet-async';
import { PageHeader } from '../components/ui/PageHeader';
import { CallToAction } from '../components/sections/CallToAction';
import { Button } from '../components/ui/Button';
import { Image } from '../components/ui/Image';
import { CalendarIcon, MapPinIcon, UserIcon, QuoteIcon } from 'lucide-react';

export const JobStories = () => {
  const jobStories = [
    {
      id: 1,
      title: 'A Family Home Saved from Storm Damage',
      customer: 'The Martinez Family',
      location: 'Miami, FL',
      date: 'March 2023',
      image: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c',
      story: 'After Hurricane Ian damaged their asphalt shingle roof, the Martinez family needed a solution that would protect their home from future storms. We installed a standing seam metal roof that not only withstood subsequent storms but also reduced their energy costs significantly.',
      quote: 'We were worried about another storm, but now we sleep soundly knowing our metal roof will protect us. The installation was quick and the team was professional.',
      outcome: 'Home protected, energy costs reduced by 40%'
    },
    {
      id: 2,
      title: 'Restoring a Historic Victorian Home',
      customer: 'Sarah & James Thompson',
      location: 'Boston, MA',
      date: 'June 2023',
      image: 'https://images.unsplash.com/photo-1575299899528-a8a3dbcebb6e',
      story: 'The Thompsons wanted to restore their 1890s Victorian home while maintaining its historic character. We worked closely with local preservation authorities to install metal shingles that matched the original aesthetic while providing modern durability.',
      quote: 'The team understood our vision and worked with us every step of the way. The roof looks perfect and we know it will last for generations.',
      outcome: 'Historic character preserved, modern protection added'
    },
    {
      id: 3,
      title: 'Commercial Building Energy Upgrade',
      customer: 'GreenTech Solutions',
      location: 'Seattle, WA',
      date: 'August 2023',
      image: 'https://images.unsplash.com/photo-1605808150359-68d7539b6af6',
      story: 'GreenTech Solutions needed to reduce their building\'s carbon footprint while maintaining operations. We installed a reflective metal roof system that qualified for energy rebates and significantly reduced their cooling costs.',
      quote: 'The metal roof was a game-changer for our sustainability goals. We\'ve seen a 50% reduction in cooling costs and received substantial energy rebates.',
      outcome: '50% energy reduction, LEED certification achieved'
    },
    {
      id: 4,
      title: 'Mountain Home Weatherproofing',
      customer: 'The Anderson Family',
      location: 'Aspen, CO',
      date: 'October 2023',
      image: 'https://images.unsplash.com/photo-1618090584176-7132b9911544',
      story: 'Living at high altitude with heavy snow loads, the Andersons needed a roof that could handle extreme weather. We installed a heavy-duty standing seam system designed for mountain conditions.',
      quote: 'We get 200+ inches of snow each year. Our new metal roof handles it beautifully and we never worry about leaks or damage.',
      outcome: 'Zero issues with heavy snow loads, improved insulation'
    },
    {
      id: 5,
      title: 'Quick Turnaround for Insurance Claim',
      customer: 'Michael Chen',
      location: 'Houston, TX',
      date: 'September 2023',
      image: 'https://images.unsplash.com/photo-1632759145351-1d592919f522',
      story: 'After hail damage, Michael needed a quick replacement to prevent further water damage. We completed the installation in just 5 days, working around his schedule and ensuring minimal disruption.',
      quote: 'I was amazed at how fast they worked without compromising quality. The roof looks great and I\'m confident it will last.',
      outcome: 'Completed in 5 days, zero disruption to daily life'
    },
    {
      id: 6,
      title: 'Eco-Friendly Home Renovation',
      customer: 'The Green Family',
      location: 'Portland, OR',
      date: 'July 2023',
      image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c',
      story: 'The Green family wanted to make their home more environmentally friendly. We installed a recycled metal roof that not only reduced their environmental impact but also qualified for tax credits.',
      quote: 'We love that our roof is made from recycled materials and will be recyclable when it eventually needs replacement. It\'s the perfect solution for our eco-conscious lifestyle.',
      outcome: '100% recycled materials, tax credits received'
    }
  ];

  return (
    <>
      <Helmet>
        <title>Job Stories | Quality Metal Roofing</title>
        <meta name="description" content="Real stories from our customers about their metal roofing installation experiences." />
      </Helmet>
      <PageHeader 
        title="Job Stories" 
        subtitle="Real stories from real customers about their metal roofing experiences" 
        backgroundImage="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c" 
      />

      <section className="py-16 bg-white">
        <div className="container mx-auto px-4 md:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">
              Customer <span className="text-primary">Stories</span>
            </h2>
            <p className="text-gray-600 max-w-3xl mx-auto">
              Every installation tells a story. Read about real experiences from homeowners and business owners who chose metal roofing.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {jobStories.map((story) => (
              <div key={story.id} className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-shadow">
                <div className="relative h-48 overflow-hidden">
                  <Image 
                    src={story.image} 
                    alt={story.title} 
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-6">
                  <div className="flex items-center text-sm text-gray-500 mb-3">
                    <CalendarIcon size={16} className="mr-2" />
                    <span>{story.date}</span>
                    <MapPinIcon size={16} className="ml-4 mr-2" />
                    <span>{story.location}</span>
                  </div>
                  <h3 className="text-xl font-bold mb-3">{story.title}</h3>
                  <div className="flex items-center text-gray-600 mb-4">
                    <UserIcon size={16} className="mr-2" />
                    <span className="text-sm">{story.customer}</span>
                  </div>
                  <p className="text-gray-600 mb-4 line-clamp-3">{story.story}</p>
                  <div className="bg-primary/10 border-l-4 border-primary p-4 mb-4">
                    <QuoteIcon size={20} className="text-primary mb-2" />
                    <p className="text-gray-700 italic text-sm">"{story.quote}"</p>
                  </div>
                  <div className="pt-4 border-t border-gray-200">
                    <p className="text-sm font-medium text-primary">{story.outcome}</p>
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
            Share Your Story
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto mb-8">
            Have a metal roofing story to share? We'd love to hear about your experience and feature it on our site.
          </p>
          <Button to="/contact">Contact Us</Button>
        </div>
      </section>

      <CallToAction />
    </>
  );
};

