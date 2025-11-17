import React from 'react';
import { Helmet } from 'react-helmet-async';
import { PageHeader } from '../components/ui/PageHeader';
import { ContactForm } from '../components/ui/ContactForm';
import { MapPinIcon, PhoneIcon, MailIcon, ClockIcon, FacebookIcon, InstagramIcon, TwitterIcon } from 'lucide-react';
export const Contact = () => {
  const officeHours = [{
    day: 'Monday - Friday',
    hours: '8:00 AM - 6:00 PM'
  }, {
    day: 'Saturday',
    hours: '9:00 AM - 2:00 PM'
  }, {
    day: 'Sunday',
    hours: 'Closed'
  }];
  return <>
      <Helmet>
        <title>Contact Us | MetalRoofPro</title>
        <meta name="description" content="Contact MetalRoofPro for expert metal roofing services. Get in touch with our team for consultations, quotes, and more information." />
      </Helmet>
      <PageHeader title="Contact Us" subtitle="Get in touch with our metal roofing experts" backgroundImage="https://images.unsplash.com/photo-1605808394481-3d00fe3c1d14" />
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4 md:px-8">
          <div className="grid md:grid-cols-2 gap-12">
            {/* Contact Information */}
            <div>
              <h2 className="text-3xl font-bold mb-6">Get In Touch</h2>
              <p className="text-gray-600 mb-8">
                Have questions about metal roofing or ready to start your
                project? Our team is here to help. Contact us using the form or
                the information below.
              </p>
              <div className="space-y-6 mb-8">
                <div className="flex items-start">
                  <div className="bg-primary bg-opacity-10 p-3 rounded-full mr-4">
                    <MapPinIcon size={24} className="text-primary" />
                  </div>
                  <div>
                    <h3 className="font-bold text-lg mb-1">Our Location</h3>
                    <p className="text-gray-600">
                      123 Roofing Way, Anytown, USA 12345
                    </p>
                  </div>
                </div>
                <div className="flex items-start">
                  <div className="bg-primary bg-opacity-10 p-3 rounded-full mr-4">
                    <PhoneIcon size={24} className="text-primary" />
                  </div>
                  <div>
                    <h3 className="font-bold text-lg mb-1">Phone Number</h3>
                    <p className="text-gray-600">(555) 123-4567</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <div className="bg-primary bg-opacity-10 p-3 rounded-full mr-4">
                    <MailIcon size={24} className="text-primary" />
                  </div>
                  <div>
                    <h3 className="font-bold text-lg mb-1">Email Address</h3>
                    <p className="text-gray-600">info@metalroofpro.com</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <div className="bg-primary bg-opacity-10 p-3 rounded-full mr-4">
                    <ClockIcon size={24} className="text-primary" />
                  </div>
                  <div>
                    <h3 className="font-bold text-lg mb-1">Office Hours</h3>
                    <div className="text-gray-600">
                      {officeHours.map((item, index) => <div key={index} className="flex justify-between mb-1">
                          <span className="mr-4">{item.day}:</span>
                          <span>{item.hours}</span>
                        </div>)}
                    </div>
                  </div>
                </div>
              </div>
              <div>
                <h3 className="font-bold text-lg mb-3">Follow Us</h3>
                <div className="flex space-x-4">
                  <a href="#" className="bg-gray-100 p-3 rounded-full hover:bg-primary hover:text-white transition-colors">
                    <FacebookIcon size={20} />
                  </a>
                  <a href="#" className="bg-gray-100 p-3 rounded-full hover:bg-primary hover:text-white transition-colors">
                    <InstagramIcon size={20} />
                  </a>
                  <a href="#" className="bg-gray-100 p-3 rounded-full hover:bg-primary hover:text-white transition-colors">
                    <TwitterIcon size={20} />
                  </a>
                </div>
              </div>
            </div>
            {/* Contact Form */}
            <div>
              <ContactForm />
            </div>
          </div>
        </div>
      </section>
      {/* Map Section */}
      <section className="py-8">
        <div className="container mx-auto px-4 md:px-8">
          <div className="bg-white rounded-lg shadow-lg overflow-hidden">
            <div className="h-96 w-full">
              {/* This would be replaced with an actual Google Maps embed in production */}
              <div className="w-full h-full bg-gray-200 flex items-center justify-center">
                <div className="text-center">
                  <MapPinIcon size={48} className="text-primary mx-auto mb-2" />
                  <p className="font-bold text-lg">
                    Map would be displayed here
                  </p>
                  <p className="text-gray-600">
                    123 Roofing Way, Anytown, USA 12345
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* Call to Action */}
      <section className="py-16 bg-gray-100">
        <div className="container mx-auto px-4 md:px-8 text-center">
          <h2 className="text-3xl font-bold mb-4">
            Ready to Transform Your Roof?
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto mb-8">
            Get a free, no-obligation estimate for your metal roofing project and
            take the first step toward a more durable, energy-efficient roof.
          </p>
          <a href="/estimates" className="bg-primary hover:bg-primary-hover text-white py-3 px-8 rounded font-medium transition-colors text-lg">
            Request a Free Estimate
          </a>
        </div>
      </section>
    </>;
};