import React, { useState } from 'react';
import { Button } from './Button';
import { CheckCircleIcon } from 'lucide-react';
export const QuoteForm = () => {
  const [formState, setFormState] = useState({
    name: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    state: '',
    zip: '',
    projectType: '',
    roofSize: '',
    timeline: '',
    message: '',
    submitted: false
  });
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const {
      name,
      value
    } = e.target;
    setFormState(prev => ({
      ...prev,
      [name]: value
    }));
  };
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // In a real application, you would handle the form submission here
    // For demo purposes, we'll just set the submitted state to true
    setFormState(prev => ({
      ...prev,
      submitted: true
    }));
  };
  if (formState.submitted) {
    return <div className="bg-white p-8 rounded-lg shadow-lg text-center">
        <CheckCircleIcon size={64} className="text-primary mx-auto mb-4" />
        <h3 className="text-2xl font-bold mb-2">Estimate Request Received!</h3>
        <p className="text-gray-600 mb-6">
          Thank you for requesting an estimate. One of our roofing specialists will
          review your project details and contact you within 24 hours.
        </p>
        <Button onClick={() => setFormState({
        name: '',
        email: '',
        phone: '',
        address: '',
        city: '',
        state: '',
        zip: '',
        projectType: '',
        roofSize: '',
        timeline: '',
        message: '',
        submitted: false
      })}>
          Request Another Estimate
        </Button>
      </div>;
  }
  return <form onSubmit={handleSubmit} className="bg-white p-6 md:p-8 rounded-lg shadow-lg">
      <h3 className="text-2xl font-bold mb-6">Request a Free Estimate</h3>
      <div className="mb-6">
        <h4 className="text-lg font-semibold mb-4 pb-2 border-b border-gray-200">
          Contact Information
        </h4>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label htmlFor="name" className="block text-gray-700 mb-2">
              Full Name <span className="text-primary">*</span>
            </label>
            <input type="text" id="name" name="name" value={formState.name} onChange={handleChange} required className="w-full px-4 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent" />
          </div>
          <div>
            <label htmlFor="email" className="block text-gray-700 mb-2">
              Email Address <span className="text-primary">*</span>
            </label>
            <input type="email" id="email" name="email" value={formState.email} onChange={handleChange} required className="w-full px-4 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent" />
          </div>
          <div>
            <label htmlFor="phone" className="block text-gray-700 mb-2">
              Phone Number <span className="text-primary">*</span>
            </label>
            <input type="tel" id="phone" name="phone" value={formState.phone} onChange={handleChange} required className="w-full px-4 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent" />
          </div>
        </div>
      </div>
      <div className="mb-6">
        <h4 className="text-lg font-semibold mb-4 pb-2 border-b border-gray-200">
          Property Information
        </h4>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="md:col-span-2">
            <label htmlFor="address" className="block text-gray-700 mb-2">
              Street Address <span className="text-primary">*</span>
            </label>
            <input type="text" id="address" name="address" value={formState.address} onChange={handleChange} required className="w-full px-4 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent" />
          </div>
          <div>
            <label htmlFor="city" className="block text-gray-700 mb-2">
              City <span className="text-primary">*</span>
            </label>
            <input type="text" id="city" name="city" value={formState.city} onChange={handleChange} required className="w-full px-4 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent" />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label htmlFor="state" className="block text-gray-700 mb-2">
                State <span className="text-primary">*</span>
              </label>
              <select id="state" name="state" value={formState.state} onChange={handleChange} required className="w-full px-4 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent">
                <option value="">Select</option>
                <option value="AL">Alabama</option>
                <option value="AK">Alaska</option>
                <option value="AZ">Arizona</option>
                {/* More states would be added in a real application */}
                <option value="CA">California</option>
                <option value="CO">Colorado</option>
                <option value="FL">Florida</option>
                <option value="TX">Texas</option>
                <option value="NY">New York</option>
              </select>
            </div>
            <div>
              <label htmlFor="zip" className="block text-gray-700 mb-2">
                ZIP Code <span className="text-primary">*</span>
              </label>
              <input type="text" id="zip" name="zip" value={formState.zip} onChange={handleChange} required className="w-full px-4 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent" />
            </div>
          </div>
        </div>
      </div>
      <div className="mb-6">
        <h4 className="text-lg font-semibold mb-4 pb-2 border-b border-gray-200">
          Project Details
        </h4>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label htmlFor="projectType" className="block text-gray-700 mb-2">
              Project Type <span className="text-primary">*</span>
            </label>
            <select id="projectType" name="projectType" value={formState.projectType} onChange={handleChange} required className="w-full px-4 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent">
              <option value="">Select</option>
              <option value="New Construction">New Construction</option>
              <option value="Roof Replacement">Roof Replacement</option>
              <option value="Roof Repair">Roof Repair</option>
              <option value="Commercial">Commercial Project</option>
            </select>
          </div>
          <div>
            <label htmlFor="roofSize" className="block text-gray-700 mb-2">
              Approximate Roof Size
            </label>
            <select id="roofSize" name="roofSize" value={formState.roofSize} onChange={handleChange} className="w-full px-4 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent">
              <option value="">Select</option>
              <option value="Less than 1,000 sq ft">
                Less than 1,000 sq ft
              </option>
              <option value="1,000 - 2,000 sq ft">1,000 - 2,000 sq ft</option>
              <option value="2,000 - 3,000 sq ft">2,000 - 3,000 sq ft</option>
              <option value="3,000+ sq ft">3,000+ sq ft</option>
              <option value="Not Sure">Not Sure</option>
            </select>
          </div>
          <div>
            <label htmlFor="timeline" className="block text-gray-700 mb-2">
              Project Timeline
            </label>
            <select id="timeline" name="timeline" value={formState.timeline} onChange={handleChange} className="w-full px-4 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent">
              <option value="">Select</option>
              <option value="Immediate">Immediate (ASAP)</option>
              <option value="1-3 months">1-3 months</option>
              <option value="3-6 months">3-6 months</option>
              <option value="6+ months">6+ months</option>
              <option value="Just researching">Just researching</option>
            </select>
          </div>
        </div>
      </div>
      <div className="mb-6">
        <label htmlFor="message" className="block text-gray-700 mb-2">
          Additional Information
        </label>
        <textarea id="message" name="message" value={formState.message} onChange={handleChange} rows={4} className="w-full px-4 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent" placeholder="Please provide any additional details about your project that would help us provide an accurate estimate."></textarea>
      </div>
      <Button type="submit" size="lg" className="w-full">
        Submit Estimate Request
      </Button>
      <p className="text-sm text-gray-500 mt-4 text-center">
        By submitting this form, you agree to be contacted regarding your
        request. We respect your privacy and will never share your information.
      </p>
    </form>;
};