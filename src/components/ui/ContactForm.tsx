import React, { useState } from 'react';
import { Button } from './Button';
import { CheckCircleIcon } from 'lucide-react';
export const ContactForm = () => {
  const [formState, setFormState] = useState({
    name: '',
    email: '',
    phone: '',
    message: '',
    submitted: false
  });
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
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
        <h3 className="text-2xl font-bold mb-2">Thank You!</h3>
        <p className="text-gray-600 mb-4">
          Your message has been sent successfully. Our team will get back to you
          as soon as possible.
        </p>
        <Button onClick={() => setFormState({
        name: '',
        email: '',
        phone: '',
        message: '',
        submitted: false
      })}>
          Send Another Message
        </Button>
      </div>;
  }
  return <form onSubmit={handleSubmit} className="bg-white p-6 md:p-8 rounded-lg shadow-lg">
      <h3 className="text-2xl font-bold mb-6">Send Us a Message</h3>
      <div className="mb-4">
        <label htmlFor="name" className="block text-gray-700 mb-2">
          Full Name <span className="text-primary">*</span>
        </label>
        <input type="text" id="name" name="name" value={formState.name} onChange={handleChange} required className="w-full px-4 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent" />
      </div>
      <div className="mb-4">
        <label htmlFor="email" className="block text-gray-700 mb-2">
          Email Address <span className="text-primary">*</span>
        </label>
        <input type="email" id="email" name="email" value={formState.email} onChange={handleChange} required className="w-full px-4 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent" />
      </div>
      <div className="mb-4">
        <label htmlFor="phone" className="block text-gray-700 mb-2">
          Phone Number
        </label>
        <input type="tel" id="phone" name="phone" value={formState.phone} onChange={handleChange} className="w-full px-4 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent" />
      </div>
      <div className="mb-6">
        <label htmlFor="message" className="block text-gray-700 mb-2">
          Message <span className="text-primary">*</span>
        </label>
        <textarea id="message" name="message" value={formState.message} onChange={handleChange} required rows={5} className="w-full px-4 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"></textarea>
      </div>
      <Button type="submit" size="lg" className="w-full">
        Submit Message
      </Button>
    </form>;
};