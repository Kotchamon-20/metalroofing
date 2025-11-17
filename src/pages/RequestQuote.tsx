import React from 'react';
import { Helmet } from 'react-helmet-async';
import { PageHeader } from '../components/ui/PageHeader';
import { QuoteForm } from '../components/ui/QuoteForm';
import { CheckIcon } from 'lucide-react';
export const RequestQuote = () => {
  const benefits = ['Free, no-obligation estimate', 'Detailed project assessment', 'Multiple material options', 'Transparent pricing', 'Financing options available', 'Professional installation', 'Industry-leading warranties'];
  return <>
      <Helmet>
        <title>Request a Free Estimate | Quality Metal Roofing</title>
        <meta name="description" content="Request a free, no-obligation estimate for your metal roofing project. Our experts will provide detailed pricing and options." />
      </Helmet>
      <PageHeader title="Request a Free Estimate" subtitle="Get a detailed estimate for your metal roofing project" backgroundImage="https://images.unsplash.com/photo-1600585154340-be6161a56a0c" />
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4 md:px-8">
          <div className="grid md:grid-cols-5 gap-12">
            {/* Estimate Form */}
            <div className="md:col-span-3">
              <QuoteForm />
            </div>
            {/* Benefits Sidebar */}
            <div className="md:col-span-2">
              <div className="bg-gray-100 p-6 md:p-8 rounded-lg">
                <h3 className="text-2xl font-bold mb-6">Why Choose Us?</h3>
                <ul className="space-y-4 mb-8">
                  {benefits.map((benefit, index) => <li key={index} className="flex items-start">
                      <div className="bg-primary rounded-full p-1 mr-3 flex-shrink-0 mt-1">
                        <CheckIcon size={14} className="text-white" />
                      </div>
                      <span>{benefit}</span>
                    </li>)}
                </ul>
                <div className="border-t border-gray-300 pt-6">
                  <h4 className="font-bold text-lg mb-3">Have Questions?</h4>
                  <p className="text-gray-600 mb-4">
                    Our team is available to answer any questions you might have
                    about metal roofing or your specific project needs.
                  </p>
                  <div className="flex items-center">
                    <span className="font-bold mr-2">Call us:</span>
                    <a href="tel:5551234567" className="text-primary hover:underline">
                      (555) 123-4567
                    </a>
                  </div>
                </div>
              </div>
              <div className="mt-8 bg-white border border-gray-200 p-6 md:p-8 rounded-lg">
                <h3 className="text-xl font-bold mb-4">
                  What Our Customers Say
                </h3>
                <div className="mb-4">
                  <div className="flex items-center mb-2">
                    {[...Array(5)].map((_, i) => <svg key={i} className="w-5 h-5 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118l-2.799-2.034c-.784-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                      </svg>)}
                  </div>
                  <p className="italic text-gray-600 mb-3">
                    "The estimate process was simple and transparent. The team took
                    the time to explain all my options and there were no
                    surprises when it came time for installation."
                  </p>
                  <p className="font-bold">- Jennifer L., Homeowner</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* Process Section */}
      <section className="py-16 bg-gray-100">
        <div className="container mx-auto px-4 md:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">
              Our Simple Estimate Process
            </h2>
            <p className="text-gray-600 max-w-3xl mx-auto">
              Getting an estimate for your metal roof is easy. Here's what to expect
              after you submit your request.
            </p>
          </div>
          <div className="grid md:grid-cols-4 gap-8">
            <div className="bg-white p-6 rounded-lg shadow-md text-center">
              <div className="bg-primary text-white rounded-full w-12 h-12 flex items-center justify-center mx-auto mb-4 text-xl font-bold">
                1
              </div>
              <h3 className="text-xl font-bold mb-2">Submit Request</h3>
              <p className="text-gray-600">
                Fill out our estimate request form with your project details.
              </p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-md text-center">
              <div className="bg-primary text-white rounded-full w-12 h-12 flex items-center justify-center mx-auto mb-4 text-xl font-bold">
                2
              </div>
              <h3 className="text-xl font-bold mb-2">Initial Contact</h3>
              <p className="text-gray-600">
                A roofing specialist will contact you within 24 hours.
              </p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-md text-center">
              <div className="bg-primary text-white rounded-full w-12 h-12 flex items-center justify-center mx-auto mb-4 text-xl font-bold">
                3
              </div>
              <h3 className="text-xl font-bold mb-2">Site Assessment</h3>
              <p className="text-gray-600">
                We'll schedule a visit to assess your roof and discuss options.
              </p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-md text-center">
              <div className="bg-primary text-white rounded-full w-12 h-12 flex items-center justify-center mx-auto mb-4 text-xl font-bold">
                4
              </div>
              <h3 className="text-xl font-bold mb-2">Detailed Estimate</h3>
              <p className="text-gray-600">
                Receive a comprehensive estimate with all costs and options clearly
                explained.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>;
};