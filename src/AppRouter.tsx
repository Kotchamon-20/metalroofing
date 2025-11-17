import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { HelmetProvider } from 'react-helmet-async';
import { Layout } from './components/layout/Layout';
import { Home } from './pages/Home';
import { About } from './pages/About';
import { Products } from './pages/Products';
import { OurWork } from './pages/OurWork';
import { Gallery } from './pages/Gallery';
import { ProjectDetail } from './pages/ProjectDetail';
import { Blog } from './pages/Blog';
import { CaseStudies } from './pages/CaseStudies';
import { JobStories } from './pages/JobStories';
import { Videos } from './pages/Videos';
import { ServiceArea } from './pages/ServiceArea';
import { FAQ } from './pages/FAQ';
import { Contact } from './pages/Contact';
import { RequestQuote } from './pages/RequestQuote';
export function AppRouter() {
  return <HelmetProvider>
      <BrowserRouter>
        <Layout>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/products" element={<Products />} />
            <Route path="/our-work" element={<OurWork />} />
            <Route path="/gallery" element={<Gallery />} />
            <Route path="/gallery/:id" element={<ProjectDetail />} />
            <Route path="/blog" element={<Blog />} />
            <Route path="/case-studies" element={<CaseStudies />} />
            <Route path="/job-stories" element={<JobStories />} />
            <Route path="/videos" element={<Videos />} />
            <Route path="/service-area" element={<ServiceArea />} />
            <Route path="/faq" element={<FAQ />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/estimates" element={<RequestQuote />} />
          </Routes>
        </Layout>
      </BrowserRouter>
    </HelmetProvider>;
}