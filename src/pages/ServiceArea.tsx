import React from 'react';
import { Helmet } from 'react-helmet-async';
import { PageHeader } from '../components/ui/PageHeader';
import { CallToAction } from '../components/sections/CallToAction';
import { Button } from '../components/ui/Button';
import { MapPinIcon, PhoneIcon, MailIcon, FacebookIcon, InstagramIcon, TwitterIcon, YoutubeIcon, LinkedinIcon } from 'lucide-react';

export const ServiceArea = () => {
  const serviceAreas = [
    {
      city: 'Austin',
      state: 'Texas',
      coverage: 'Greater Austin Metro Area',
      description: 'Serving residential and commercial properties throughout the Austin metropolitan area.'
    },
    {
      city: 'Dallas',
      state: 'Texas',
      coverage: 'Dallas-Fort Worth Metroplex',
      description: 'Full service coverage for the entire DFW region including surrounding suburbs.'
    },
    {
      city: 'Houston',
      state: 'Texas',
      coverage: 'Greater Houston Area',
      description: 'Expert metal roofing services for homes and businesses in the Houston area.'
    },
    {
      city: 'San Antonio',
      state: 'Texas',
      coverage: 'San Antonio Metro',
      description: 'Professional metal roofing installation and repair services throughout San Antonio.'
    },
    {
      city: 'Denver',
      state: 'Colorado',
      coverage: 'Denver Metro Area',
      description: 'Serving the Denver metropolitan area with premium metal roofing solutions.'
    },
    {
      city: 'Phoenix',
      state: 'Arizona',
      coverage: 'Phoenix Metro Area',
      description: 'Energy-efficient metal roofing perfect for the Arizona climate.'
    }
  ];

  const socialMediaLinks = [
    {
      name: 'Facebook',
      icon: <FacebookIcon size={24} />,
      url: '#',
      followers: '12.5K'
    },
    {
      name: 'Instagram',
      icon: <InstagramIcon size={24} />,
      url: '#',
      followers: '8.9K'
    },
    {
      name: 'Twitter',
      icon: <TwitterIcon size={24} />,
      url: '#',
      followers: '5.2K'
    },
    {
      name: 'YouTube',
      icon: <YoutubeIcon size={24} />,
      url: '#',
      followers: '15.3K'
    },
    {
      name: 'LinkedIn',
      icon: <LinkedinIcon size={24} />,
      url: '#',
      followers: '3.1K'
    }
  ];

  return (
    <>
      <Helmet>
        <title>Service Area | Quality Metal Roofing</title>
        <meta name="description" content="Find out if we serve your area and connect with us on social media." />
      </Helmet>
      <PageHeader 
        title="Service Area" 
        subtitle="See where we operate and connect with us on social media" 
        backgroundImage="https://images.unsplash.com/photo-1605808394481-3d00fe3c1d14" 
      />

      <section className="py-16 bg-white">
        <div className="container mx-auto px-4 md:px-8">
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Service Areas */}
            <div>
              <h2 className="text-3xl font-bold mb-6">
                Areas We <span className="text-primary">Serve</span>
              </h2>
              <p className="text-gray-600 mb-8">
                We provide professional metal roofing services across multiple states. 
                Check if we serve your area or contact us to see if we can help with your project.
              </p>

              <div className="space-y-6">
                {serviceAreas.map((area, index) => (
                  <div key={index} className="bg-gray-50 rounded-lg p-6 hover:shadow-md transition-shadow">
                    <div className="flex items-start">
                      <div className="bg-primary/10 p-3 rounded-full mr-4">
                        <MapPinIcon size={24} className="text-primary" />
                      </div>
                      <div className="flex-1">
                        <h3 className="text-xl font-bold mb-1">
                          {area.city}, {area.state}
                        </h3>
                        <p className="text-primary font-medium mb-2">{area.coverage}</p>
                        <p className="text-gray-600 text-sm">{area.description}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-8 p-6 bg-primary/10 rounded-lg border border-primary/20">
                <h3 className="font-bold text-lg mb-2">Don't See Your Area?</h3>
                <p className="text-gray-600 mb-4">
                  We're always expanding our service areas. Contact us to see if we can serve your location.
                </p>
                <Button to="/contact">Contact Us</Button>
              </div>
            </div>

            {/* Location Map */}
            <div id="map" className="scroll-mt-20">
              <h2 className="text-3xl font-bold mb-6">
                Find Us on the <span className="text-primary">Map</span>
              </h2>
              <div className="bg-gray-100 rounded-lg overflow-hidden shadow-lg mb-8">
                <div className="h-96 w-full bg-gray-200 flex items-center justify-center">
                  <div className="text-center">
                    <MapPinIcon size={64} className="text-primary mx-auto mb-4" />
                    <p className="font-bold text-lg mb-2">Interactive Map</p>
                    <p className="text-gray-600 mb-4">
                      123 Roofing Way, Anytown, USA 12345
                    </p>
                    <p className="text-sm text-gray-500">
                      (Map integration would be displayed here)
                    </p>
                  </div>
                </div>
              </div>

              {/* Contact Information */}
              <div className="bg-white rounded-lg shadow-lg p-6">
                <h3 className="text-xl font-bold mb-4">Contact Information</h3>
                <div className="space-y-4">
                  <div className="flex items-start">
                    <MapPinIcon size={20} className="text-primary mr-3 mt-1 flex-shrink-0" />
                    <div>
                      <p className="font-medium">Address</p>
                      <p className="text-gray-600">123 Roofing Way, Anytown, USA 12345</p>
                    </div>
                  </div>
                  <div className="flex items-center">
                    <PhoneIcon size={20} className="text-primary mr-3 flex-shrink-0" />
                    <div>
                      <p className="font-medium">Phone</p>
                      <p className="text-gray-600">(555) 123-4567</p>
                    </div>
                  </div>
                  <div className="flex items-center">
                    <MailIcon size={20} className="text-primary mr-3 flex-shrink-0" />
                    <div>
                      <p className="font-medium">Email</p>
                      <p className="text-gray-600">info@metalroofpro.com</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Social Media Section */}
      <section id="social" className="py-16 bg-gray-100 scroll-mt-20">
        <div className="container mx-auto px-4 md:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">
              Connect With Us on <span className="text-primary">Social Media</span>
            </h2>
            <p className="text-gray-600 max-w-3xl mx-auto">
              Follow us for project updates, tips, customer stories, and special offers.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-6 max-w-5xl mx-auto">
            {socialMediaLinks.map((social, index) => (
              <a
                key={index}
                href={social.url}
                className="bg-white rounded-lg shadow-md p-6 text-center hover:shadow-xl transition-all transform hover:-translate-y-1 group"
              >
                <div className="text-primary mb-4 flex justify-center group-hover:scale-110 transition-transform">
                  {social.icon}
                </div>
                <h3 className="font-bold text-lg mb-2">{social.name}</h3>
                <p className="text-gray-600 text-sm mb-2">{social.followers} Followers</p>
                <span className="text-primary text-sm font-medium group-hover:underline">
                  Follow Us
                </span>
              </a>
            ))}
          </div>

          <div className="mt-12 text-center">
            <p className="text-gray-600 mb-6">
              Stay connected and be the first to know about new projects, tips, and special offers.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              {socialMediaLinks.map((social, index) => (
                <a
                  key={index}
                  href={social.url}
                  className="bg-primary hover:bg-primary-hover text-white px-6 py-3 rounded-full font-medium transition-colors flex items-center"
                >
                  {social.icon}
                  <span className="ml-2">{social.name}</span>
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>

      <CallToAction />
    </>
  );
};

