import React, { useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { PageHeader } from '../components/ui/PageHeader';
import { CallToAction } from '../components/sections/CallToAction';
import { ChevronDownIcon, ChevronUpIcon, SearchIcon } from 'lucide-react';
export const FAQ = () => {
  const faqCategories = ['All', 'General', 'Installation', 'Materials', 'Maintenance', 'Cost & Financing', 'Warranty'];
  const [activeCategory, setActiveCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [expandedItems, setExpandedItems] = useState<number[]>([]);
  const faqItems = [{
    id: 1,
    question: 'How long do metal roofs last?',
    answer: 'Metal roofs are known for their exceptional longevity. Depending on the specific material, a properly installed metal roof can last 40-70 years. Standing seam and other premium metal roofing systems often come with warranties of 50 years or more, while copper roofs can last well over 100 years with proper maintenance.',
    category: 'General'
  }, {
    id: 2,
    question: 'Are metal roofs noisy when it rains?',
    answer: 'This is a common misconception. Modern metal roofing systems are installed with solid sheathing and insulation underneath, which significantly dampens sound. In fact, properly installed metal roofs are no noisier than other roofing materials during rain or hail. The attic space and insulation in your home also provide additional sound barriers.',
    category: 'General'
  }, {
    id: 3,
    question: 'Can metal roofs be installed over existing shingles?',
    answer: 'In many cases, yes. Metal roofs can often be installed over existing shingle roofs, which can save on removal costs and reduce landfill waste. However, this depends on local building codes, the condition of your existing roof, and the specific metal roofing system being installed. Our experts will assess your current roof to determine if an overlay installation is appropriate.',
    category: 'Installation'
  }, {
    id: 4,
    question: 'How long does it take to install a metal roof?',
    answer: 'The installation time for a metal roof varies depending on the size and complexity of your roof, the specific metal roofing system being installed, and weather conditions. For an average residential home, installation typically takes 1-2 weeks. Our team will provide you with a specific timeline during your consultation.',
    category: 'Installation'
  }, {
    id: 5,
    question: 'What types of metal roofing materials do you offer?',
    answer: 'We offer a variety of metal roofing materials to suit different aesthetic preferences, performance requirements, and budgets. Our options include galvanized steel, aluminum, zinc, copper, and various alloys. Each material has its own unique characteristics in terms of appearance, durability, and price point. Our experts can help you choose the best option for your specific needs.',
    category: 'Materials'
  }, {
    id: 6,
    question: 'Will a metal roof make my home too hot in summer?',
    answer: 'No, in fact, metal roofs can help keep your home cooler in summer. Metal roofing reflects solar radiant heat rather than absorbing it, which can reduce cooling costs by 10-25%. Many metal roofing systems are also designed with special reflective coatings that further enhance energy efficiency. The installation method, which often includes an air gap between the metal and roof deck, also helps with temperature regulation.',
    category: 'General'
  }, {
    id: 7,
    question: 'How do I maintain my metal roof?',
    answer: 'Metal roofs require minimal maintenance compared to other roofing materials. Basic maintenance includes periodic inspections (1-2 times per year), clearing debris from valleys and gutters, checking and resealing any exposed fasteners if needed, and washing the roof if you notice any dirt buildup. We provide detailed maintenance guidelines specific to your metal roofing system upon completion of installation.',
    category: 'Maintenance'
  }, {
    id: 8,
    question: 'How much does a metal roof cost compared to asphalt shingles?',
    answer: 'The initial cost of a metal roof is typically 2-3 times higher than traditional asphalt shingles. However, when considering the total lifecycle cost, metal roofing often proves to be more economical due to its longevity (2-3 times longer lifespan), minimal maintenance requirements, potential energy savings, and possible insurance discounts. We offer detailed cost comparisons during consultations to help you understand the long-term value.',
    category: 'Cost & Financing'
  }, {
    id: 9,
    question: 'Do you offer financing options for metal roof installation?',
    answer: 'Yes, we offer several financing options to make metal roofing more accessible. These include fixed-rate loans, same-as-cash programs, and long-term financing with competitive interest rates. We can also help you explore potential tax credits and incentives that may be available for energy-efficient roofing upgrades. Our team will work with you to find a payment solution that fits your budget.',
    category: 'Cost & Financing'
  }, {
    id: 10,
    question: 'What warranties do you offer on metal roofing?',
    answer: 'We provide comprehensive warranties on both materials and workmanship. Our material warranties typically range from 30-50 years depending on the specific metal roofing system, with coverage for fading, chalking, and finish integrity. We also offer a 10-year workmanship warranty on our installations. All warranty details are clearly explained and documented before installation begins.',
    category: 'Warranty'
  }, {
    id: 11,
    question: 'Can metal roofs withstand extreme weather?',
    answer: "Metal roofs are among the most durable roofing options for extreme weather conditions. They can withstand high winds (up to 140+ mph when properly installed), are highly resistant to impact damage from hail, shed snow efficiently, and are non-combustible for excellent fire protection. Their durability in harsh weather is one of the main reasons they're becoming increasingly popular in areas prone to severe storms.",
    category: 'Materials'
  }, {
    id: 12,
    question: 'How often should I inspect my metal roof?',
    answer: "We recommend inspecting your metal roof at least once or twice a year, ideally in spring and fall. Additionally, it's wise to check your roof after any major storm or extreme weather event. During these inspections, look for any loose fasteners, sealant failures, or minor damages that could be addressed before they become larger issues.",
    category: 'Maintenance'
  }];
  const toggleItem = (id: number) => {
    setExpandedItems(prev => prev.includes(id) ? prev.filter(item => item !== id) : [...prev, id]);
  };
  const filteredFAQs = faqItems.filter(item => {
    const matchesCategory = activeCategory === 'All' || item.category === activeCategory;
    const matchesSearch = item.question.toLowerCase().includes(searchQuery.toLowerCase()) || item.answer.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });
  return <>
      <Helmet>
        <title>Frequently Asked Questions | MetalRoofPro</title>
        <meta name="description" content="Find answers to common questions about metal roofing, installation, maintenance, and more." />
      </Helmet>
      <PageHeader title="Frequently Asked Questions" subtitle="Find answers to common questions about metal roofing" backgroundImage="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c" />
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4 md:px-8">
          <div className="max-w-4xl mx-auto">
            {/* Search Bar */}
            <div className="mb-8">
              <div className="relative">
                <input type="text" placeholder="Search FAQ..." value={searchQuery} onChange={e => setSearchQuery(e.target.value)} className="w-full px-4 py-3 pl-12 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent" />
                <SearchIcon className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
              </div>
            </div>
            {/* Category Filters */}
            <div className="flex flex-wrap gap-2 mb-8">
              {faqCategories.map(category => <button key={category} className={`px-4 py-2 rounded-full text-sm ${activeCategory === category ? 'bg-primary text-white' : 'bg-gray-100 text-gray-800 hover:bg-gray-200'} transition-colors`} onClick={() => setActiveCategory(category)}>
                  {category}
                </button>)}
            </div>
            {/* FAQ Items */}
            <div className="space-y-4">
              {filteredFAQs.length > 0 ? filteredFAQs.map(item => <div key={item.id} className="border border-gray-200 rounded-lg overflow-hidden">
                    <button className="w-full flex justify-between items-center p-4 bg-white hover:bg-gray-50 text-left focus:outline-none" onClick={() => toggleItem(item.id)}>
                      <span className="font-medium text-lg">
                        {item.question}
                      </span>
                      {expandedItems.includes(item.id) ? <ChevronUpIcon size={20} /> : <ChevronDownIcon size={20} />}
                    </button>
                    {expandedItems.includes(item.id) && <div className="p-4 pt-0 bg-white">
                        <div className="pt-4 border-t">
                          <p className="text-gray-600">{item.answer}</p>
                        </div>
                      </div>}
                  </div>) : <div className="text-center py-8">
                  <p className="text-gray-600">
                    No FAQ items match your search. Please try different
                    keywords.
                  </p>
                </div>}
            </div>
            {/* Still Have Questions */}
            <div className="mt-12 bg-gray-100 p-6 md:p-8 rounded-lg text-center">
              <h3 className="text-xl font-bold mb-2">Still Have Questions?</h3>
              <p className="text-gray-600 mb-4">
                Our team is ready to answer any questions you may have about
                metal roofing.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <a href="/contact" className="bg-primary hover:bg-primary-hover text-white py-2 px-6 rounded font-medium transition-colors">
                  Contact Us
                </a>
                <a href="/estimates" className="border-2 border-primary text-primary hover:bg-primary hover:text-white py-2 px-6 rounded font-medium transition-colors">
                  Get an Estimate
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
      <CallToAction />
    </>;
};