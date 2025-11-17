import React from 'react';
import { Button } from '../ui/Button';
import { PhoneIcon, MailIcon } from 'lucide-react';
export const CallToAction = () => {
  return <section className="py-16 md:py-20 bg-secondary text-white">
      <div className="container mx-auto px-4 md:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Ready to Upgrade to a{' '}
            <span className="text-primary">Premium Metal Roof</span>?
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
              <span>info@metalroofpro.com</span>
            </div>
          </div>
        </div>
      </div>
    </section>;
};