import React from 'react';
import { Helmet } from 'react-helmet-async';
import { PageHeader } from '../components/ui/PageHeader';
import { CallToAction } from '../components/sections/CallToAction';
import { Image } from '../components/ui/Image';
import { CheckIcon } from 'lucide-react';
export const About = () => {
  const teamMembers = [{
    name: 'John Smith',
    position: 'Founder & CEO',
    image: 'https://images.unsplash.com/photo-1560250097-0b93528c311a',
    bio: 'With over 25 years of experience in the roofing industry, John founded MetalRoofPro with a vision to revolutionize residential roofing with premium metal solutions.'
  }, {
    name: 'Sarah Johnson',
    position: 'Operations Manager',
    image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2',
    bio: 'Sarah ensures that every project runs smoothly from initial consultation to final inspection, with a keen eye for detail and customer satisfaction.'
  }, {
    name: 'Michael Rodriguez',
    position: 'Lead Installer',
    image: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d',
    bio: 'Michael leads our installation team with precision and expertise, bringing 15 years of specialized metal roofing installation experience.'
  }, {
    name: 'Jennifer Lee',
    position: 'Customer Relations',
    image: 'https://images.unsplash.com/photo-1580489944761-15a19d654956',
    bio: 'Jennifer is dedicated to ensuring every customer receives personalized attention and clear communication throughout their roofing project.'
  }];
  return <>
      <Helmet>
        <title>About Us | MetalRoofPro - Premium Metal Roofing Solutions</title>
        <meta name="description" content="Learn about MetalRoofPro's history, our expert team, and our commitment to providing the highest quality metal roofing solutions." />
      </Helmet>
      <PageHeader title="About MetalRoofPro" subtitle="Your trusted partner in premium metal roofing solutions since 2005" backgroundImage="https://images.unsplash.com/photo-1600585154340-be6161a56a0c" />
      {/* Our Story Section */}
      <section id="history" className="py-16 bg-white scroll-mt-20">
        <div className="container mx-auto px-4 md:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold mb-6">Our Story</h2>
              <p className="text-gray-600 mb-4">
                Founded in 2005, MetalRoofPro began with a simple mission: to
                provide homeowners with roofing solutions that truly last a
                lifetime. Our founder, John Smith, had spent decades in the
                traditional roofing industry and was frustrated by the
                limitations and short lifespan of conventional materials.
              </p>
              <p className="text-gray-600 mb-4">
                After witnessing countless homeowners replace their asphalt
                shingle roofs every 15-20 years, John decided there had to be a
                better way. He assembled a team of experts and focused
                exclusively on metal roofing systems, which offer superior
                durability, energy efficiency, and aesthetic appeal.
              </p>
              <p className="text-gray-600">
                Today, MetalRoofPro has grown to become a leader in the metal
                roofing industry, serving homeowners across the country with
                premium products and exceptional installation services. We've
                completed over 5,000 installations and continue to innovate with
                new metal roofing technologies and techniques.
              </p>
            </div>
            <div className="relative">
              <Image src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c" alt="MetalRoofPro headquarters" className="rounded-lg shadow-lg w-full h-auto" />
              <div className="absolute -bottom-6 -right-6 bg-primary text-white p-4 rounded-lg shadow-lg">
                <p className="font-bold text-xl">17+</p>
                <p className="text-sm">Years of Excellence</p>
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* Values Section */}
      <section id="mission" className="py-16 bg-gray-100 scroll-mt-20">
        <div className="container mx-auto px-4 md:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Our Core Values</h2>
            <p className="text-gray-600 max-w-3xl mx-auto">
              At MetalRoofPro, everything we do is guided by our commitment to
              quality, integrity, and customer satisfaction.
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow">
              <div className="bg-primary h-12 w-12 rounded-full flex items-center justify-center mb-4">
                <CheckIcon className="text-white" size={24} />
              </div>
              <h3 className="text-xl font-bold mb-2">Quality</h3>
              <p className="text-gray-600">
                We never compromise on materials or workmanship. Every roof we
                install meets the highest industry standards.
              </p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow">
              <div className="bg-primary h-12 w-12 rounded-full flex items-center justify-center mb-4">
                <CheckIcon className="text-white" size={24} />
              </div>
              <h3 className="text-xl font-bold mb-2">Integrity</h3>
              <p className="text-gray-600">
                We operate with transparency and honesty in all our dealings,
                from accurate quotes to clear communication.
              </p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow">
              <div className="bg-primary h-12 w-12 rounded-full flex items-center justify-center mb-4">
                <CheckIcon className="text-white" size={24} />
              </div>
              <h3 className="text-xl font-bold mb-2">Innovation</h3>
              <p className="text-gray-600">
                We continuously research and adopt the latest advancements in
                metal roofing technology.
              </p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow">
              <div className="bg-primary h-12 w-12 rounded-full flex items-center justify-center mb-4">
                <CheckIcon className="text-white" size={24} />
              </div>
              <h3 className="text-xl font-bold mb-2">Sustainability</h3>
              <p className="text-gray-600">
                We're committed to eco-friendly practices and products that
                reduce environmental impact.
              </p>
            </div>
          </div>
        </div>
      </section>
      {/* Team Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4 md:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Meet Our Team</h2>
            <p className="text-gray-600 max-w-3xl mx-auto">
              Our success is built on the expertise and dedication of our team
              members, who bring years of experience to every project.
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {teamMembers.map((member, index) => <div key={index} className="bg-white rounded-lg overflow-hidden shadow-lg">
                <div className="h-64 overflow-hidden">
                  <Image src={member.image} alt={member.name} className="w-full h-full object-cover" />
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold mb-1">{member.name}</h3>
                  <p className="text-primary font-medium mb-3">
                    {member.position}
                  </p>
                  <p className="text-gray-600">{member.bio}</p>
                </div>
              </div>)}
          </div>
        </div>
      </section>
      {/* Certifications Section */}
      <section className="py-16 bg-gray-100">
        <div className="container mx-auto px-4 md:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Our Certifications</h2>
            <p className="text-gray-600 max-w-3xl mx-auto">
              We maintain the highest industry standards through continuous
              training and certification.
            </p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div className="bg-white p-6 rounded-lg shadow-md text-center">
              <Image 
                src="https://www.metalroofing.org/wp-content/uploads/2019/05/MRA_logo_2c-300x300.png" 
                alt="Metal Roofing Alliance Certified" 
                className="h-16 mx-auto mb-4"
                fallbackSrc="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='120' height='120'%3E%3Crect fill='%23f3f4f6' width='120' height='120'/%3E%3Ctext fill='%236b7280' font-family='Arial' font-size='12' x='50%25' y='50%25' text-anchor='middle' dy='.3em'%3EMRA%3C/text%3E%3C/svg%3E"
              />
              <h3 className="font-bold">Metal Roofing Alliance</h3>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-md text-center">
              <Image 
                src="https://www.nrca.net/images/default-source/default-album/nrca-logo.png" 
                alt="NRCA Member" 
                className="h-16 mx-auto mb-4"
                fallbackSrc="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='120' height='120'%3E%3Crect fill='%23f3f4f6' width='120' height='120'/%3E%3Ctext fill='%236b7280' font-family='Arial' font-size='12' x='50%25' y='50%25' text-anchor='middle' dy='.3em'%3ENRCA%3C/text%3E%3C/svg%3E"
              />
              <h3 className="font-bold">NRCA Member</h3>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-md text-center">
              <Image 
                src="https://www.energystar.gov/sites/default/files/asset/document/ES_Signature_Color.png" 
                alt="Energy Star Partner" 
                className="h-16 mx-auto mb-4"
                fallbackSrc="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='120' height='120'%3E%3Crect fill='%23f3f4f6' width='120' height='120'/%3E%3Ctext fill='%236b7280' font-family='Arial' font-size='12' x='50%25' y='50%25' text-anchor='middle' dy='.3em'%3EEnergy Star%3C/text%3E%3C/svg%3E"
              />
              <h3 className="font-bold">Energy Star Partner</h3>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-md text-center">
              <Image 
                src="https://www.gaf.com/en-us/document-library/images/logos/gaf-logo.png" 
                alt="GAF Certified" 
                className="h-16 mx-auto mb-4"
                fallbackSrc="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='120' height='120'%3E%3Crect fill='%23f3f4f6' width='120' height='120'/%3E%3Ctext fill='%236b7280' font-family='Arial' font-size='12' x='50%25' y='50%25' text-anchor='middle' dy='.3em'%3EGAF%3C/text%3E%3C/svg%3E"
              />
              <h3 className="font-bold">GAF Certified</h3>
            </div>
          </div>
        </div>
      </section>
      {/* Testimonials Section */}
      <section id="testimonials" className="py-16 bg-white scroll-mt-20">
        <div className="container mx-auto px-4 md:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">
              What Our <span className="text-primary">Clients Say</span>
            </h2>
            <p className="text-gray-600 max-w-3xl mx-auto">
              Don't just take our word for it. Here's what homeowners across the
              country are saying about their Quality Metal Roofing experience.
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[{
              quote: "The metal roof installed by Quality Metal Roofing has completely transformed our home. Not only does it look stunning, but we've already noticed a difference in our energy bills.",
              name: 'Jennifer L.',
              location: 'Homeowner in Texas'
            }, {
              quote: "After our metal roof was installed, we survived a major storm that damaged many of our neighbors' traditional shingle roofs. Ours remained perfectly intact.",
              name: 'Robert M.',
              location: 'Homeowner in Florida'
            }, {
              quote: 'The team was professional, clean, and efficient. They completed our roof ahead of schedule and the quality of workmanship is exceptional.',
              name: 'Sarah K.',
              location: 'Homeowner in California'
            }, {
              quote: 'We were impressed by their attention to detail and commitment to quality. The installation process was smooth and the final result exceeded our expectations.',
              name: 'Michael D.',
              location: 'Homeowner in Colorado'
            }, {
              quote: 'The metal roof has been a game-changer for our home. It looks beautiful, performs excellently, and we know it will last for decades.',
              name: 'Emily R.',
              location: 'Homeowner in Arizona'
            }, {
              quote: 'Outstanding service from start to finish. The team was knowledgeable, professional, and made the entire process stress-free.',
              name: 'David T.',
              location: 'Homeowner in Washington'
            }].map((testimonial, index) => (
              <div key={index} className="bg-white p-6 rounded-lg shadow-lg border border-gray-100">
                <div className="flex items-center mb-4">
                  {[...Array(5)].map((_, i) => (
                    <svg key={i} className="w-5 h-5 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118l-2.799-2.034c-.784-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>
                <p className="text-gray-600 mb-6 italic">"{testimonial.quote}"</p>
                <div className="flex items-center">
                  <div className="w-12 h-12 rounded-full bg-gray-200 flex items-center justify-center mr-4">
                    <span className="text-gray-500 font-bold">{testimonial.name.charAt(0)}</span>
                  </div>
                  <div>
                    <h4 className="font-bold">{testimonial.name}</h4>
                    <p className="text-sm text-gray-500">{testimonial.location}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
      <CallToAction />
    </>;
};