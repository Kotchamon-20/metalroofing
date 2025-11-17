import React from 'react';
import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import { PageHeader } from '../components/ui/PageHeader';
import { CallToAction } from '../components/sections/CallToAction';
import { Image } from '../components/ui/Image';
import { CalendarIcon, ClockIcon, UserIcon, TagIcon } from 'lucide-react';
export const Blog = () => {
  const featuredPost = {
    id: 1,
    title: 'The Ultimate Guide to Metal Roofing: Everything You Need to Know',
    excerpt: 'Metal roofing has become increasingly popular for both residential and commercial buildings. In this comprehensive guide, we cover everything from the types of metal roofing to installation and maintenance.',
    image: 'https://images.unsplash.com/photo-1632759145351-1d592919f522',
    date: 'May 15, 2023',
    author: 'John Smith',
    readTime: '10 min read',
    categories: ['Guide', 'Metal Roofing']
  };
  const blogPosts = [{
    id: 2,
    title: '5 Reasons Metal Roofing Is More Energy Efficient',
    excerpt: 'Learn how metal roofing can significantly reduce your energy costs through improved insulation, reflective properties, and more.',
    image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c',
    date: 'April 28, 2023',
    author: 'Sarah Johnson',
    readTime: '6 min read',
    categories: ['Energy Efficiency', 'Benefits']
  }, {
    id: 3,
    title: 'Metal vs. Asphalt Shingles: A Comprehensive Comparison',
    excerpt: 'Trying to decide between metal roofing and traditional asphalt shingles? This detailed comparison covers durability, cost, aesthetics, and more.',
    image: 'https://images.unsplash.com/photo-1575299899528-a8a3dbcebb6e',
    date: 'April 15, 2023',
    author: 'Michael Rodriguez',
    readTime: '8 min read',
    categories: ['Comparison', 'Materials']
  }, {
    id: 4,
    title: 'How to Maintain Your Metal Roof for Maximum Lifespan',
    excerpt: 'Metal roofs are low maintenance, but proper care can extend their lifespan even further. Follow these simple maintenance tips.',
    image: 'https://images.unsplash.com/photo-1622993215810-77e815a5fdb5',
    date: 'March 22, 2023',
    author: 'Jennifer Lee',
    readTime: '5 min read',
    categories: ['Maintenance', 'Tips']
  }, {
    id: 5,
    title: 'Metal Roofing Myths Debunked',
    excerpt: 'There are many misconceptions about metal roofing. We address the most common myths and provide the facts.',
    image: 'https://images.unsplash.com/photo-1605808150359-68d7539b6af6',
    date: 'March 10, 2023',
    author: 'Robert Wilson',
    readTime: '7 min read',
    categories: ['Myths', 'Facts']
  }, {
    id: 6,
    title: 'Choosing the Right Metal Roof Color for Your Home',
    excerpt: "The color of your metal roof can significantly impact your home's appearance and energy efficiency. Here's how to make the right choice.",
    image: 'https://images.unsplash.com/photo-1618090584176-7132b9911544',
    date: 'February 18, 2023',
    author: 'Emily Chen',
    readTime: '6 min read',
    categories: ['Design', 'Colors']
  }, {
    id: 7,
    title: 'The Environmental Benefits of Metal Roofing',
    excerpt: 'Metal roofing is one of the most eco-friendly roofing options available. Discover its numerous environmental benefits.',
    image: 'https://images.unsplash.com/photo-1605808394481-3d00fe3c1d14',
    date: 'February 5, 2023',
    author: 'David Miller',
    readTime: '5 min read',
    categories: ['Environmental', 'Sustainability']
  }];
  const categories = [{
    name: 'Guide',
    count: 8
  }, {
    name: 'Metal Roofing',
    count: 15
  }, {
    name: 'Benefits',
    count: 12
  }, {
    name: 'Maintenance',
    count: 6
  }, {
    name: 'Comparison',
    count: 5
  }, {
    name: 'Design',
    count: 7
  }, {
    name: 'Environmental',
    count: 4
  }];
  return <>
      <Helmet>
        <title>Roofing Guide & Blog | MetalRoofPro</title>
        <meta name="description" content="Expert advice, guides, and articles about metal roofing, maintenance tips, and industry insights." />
      </Helmet>
      <PageHeader title="Roofing Guide & Blog" subtitle="Expert advice and insights about metal roofing" backgroundImage="https://images.unsplash.com/photo-1605808150359-68d7539b6af6" />
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4 md:px-8">
          {/* Featured Post */}
          <div className="mb-16">
            <h2 className="text-3xl font-bold mb-8">Featured Article</h2>
            <div className="grid md:grid-cols-2 gap-8 bg-white rounded-lg shadow-lg overflow-hidden">
              <div className="h-full">
                <Image src={featuredPost.image} alt={featuredPost.title} className="w-full h-full object-cover" />
              </div>
              <div className="p-6 md:p-8 flex flex-col justify-between">
                <div>
                  <div className="flex flex-wrap gap-2 mb-3">
                    {featuredPost.categories.map(category => <span key={category} className="bg-primary bg-opacity-10 text-primary px-3 py-1 rounded-full text-sm font-medium">
                        {category}
                      </span>)}
                  </div>
                  <h3 className="text-2xl md:text-3xl font-bold mb-4">
                    {featuredPost.title}
                  </h3>
                  <p className="text-gray-600 mb-6">{featuredPost.excerpt}</p>
                </div>
                <div>
                  <div className="flex flex-wrap items-center text-sm text-gray-500 mb-4">
                    <div className="flex items-center mr-4">
                      <CalendarIcon size={16} className="mr-1" />
                      {featuredPost.date}
                    </div>
                    <div className="flex items-center mr-4">
                      <UserIcon size={16} className="mr-1" />
                      {featuredPost.author}
                    </div>
                    <div className="flex items-center">
                      <ClockIcon size={16} className="mr-1" />
                      {featuredPost.readTime}
                    </div>
                  </div>
                  <Link to={`/blog/${featuredPost.id}`} className="inline-block bg-primary hover:bg-primary-hover text-white py-2 px-6 rounded font-medium transition-colors">
                    Read More
                  </Link>
                </div>
              </div>
            </div>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {/* Blog Posts */}
            <div className="md:col-span-2">
              <h2 className="text-2xl font-bold mb-8">Latest Articles</h2>
              <div className="grid md:grid-cols-2 gap-8">
                {blogPosts.map(post => <div key={post.id} className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow">
                    <div className="h-48 overflow-hidden">
                      <Image src={post.image} alt={post.title} className="w-full h-full object-cover transition-transform hover:scale-105" />
                    </div>
                    <div className="p-6">
                      <div className="flex flex-wrap gap-2 mb-2">
                        {post.categories.map(category => <span key={category} className="bg-gray-100 text-gray-600 px-2 py-1 rounded-full text-xs">
                            {category}
                          </span>)}
                      </div>
                      <h3 className="text-xl font-bold mb-3">{post.title}</h3>
                      <p className="text-gray-600 mb-4 line-clamp-3">
                        {post.excerpt}
                      </p>
                      <div className="flex justify-between items-center">
                        <div className="text-sm text-gray-500">
                          <div className="flex items-center">
                            <CalendarIcon size={14} className="mr-1" />
                            {post.date}
                          </div>
                        </div>
                        <Link to={`/blog/${post.id}`} className="text-primary hover:underline font-medium">
                          Read More
                        </Link>
                      </div>
                    </div>
                  </div>)}
              </div>
              <div className="mt-8 text-center">
                <button className="border-2 border-primary text-primary hover:bg-primary hover:text-white py-2 px-6 rounded font-medium transition-colors">
                  Load More Articles
                </button>
              </div>
            </div>
            {/* Sidebar */}
            <div>
              {/* Search */}
              <div className="bg-white rounded-lg shadow-md p-6 mb-8">
                <h3 className="text-lg font-bold mb-4">Search</h3>
                <div className="relative">
                  <input type="text" placeholder="Search articles..." className="w-full px-4 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent" />
                  <button className="absolute right-3 top-1/2 transform -translate-y-1/2">
                    <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path>
                    </svg>
                  </button>
                </div>
              </div>
              {/* Categories */}
              <div className="bg-white rounded-lg shadow-md p-6 mb-8">
                <h3 className="text-lg font-bold mb-4">Categories</h3>
                <ul className="space-y-2">
                  {categories.map(category => <li key={category.name}>
                      <Link to={`/blog/category/${category.name.toLowerCase()}`} className="flex justify-between items-center hover:text-primary transition-colors">
                        <span className="flex items-center">
                          <TagIcon size={16} className="mr-2" />
                          {category.name}
                        </span>
                        <span className="bg-gray-100 text-gray-600 px-2 py-1 rounded-full text-xs">
                          {category.count}
                        </span>
                      </Link>
                    </li>)}
                </ul>
              </div>
              {/* Popular Posts */}
              <div className="bg-white rounded-lg shadow-md p-6">
                <h3 className="text-lg font-bold mb-4">Popular Posts</h3>
                <ul className="space-y-4">
                  {blogPosts.slice(0, 3).map(post => <li key={post.id} className="flex gap-3">
                      <div className="w-20 h-20 flex-shrink-0">
                        <Image src={post.image} alt={post.title} className="w-full h-full object-cover rounded" />
                      </div>
                      <div>
                        <h4 className="font-medium mb-1 line-clamp-2">
                          <Link to={`/blog/${post.id}`} className="hover:text-primary transition-colors">
                            {post.title}
                          </Link>
                        </h4>
                        <p className="text-sm text-gray-500">{post.date}</p>
                      </div>
                    </li>)}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>
      <CallToAction />
    </>;
};