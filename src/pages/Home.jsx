import React from 'react';
import Hero from '../components/Hero';
import FeaturesGrid from '../components/FeaturesGrid';
import HowItWorks from '../components/HowItWorks';
import Pricing from '../components/Pricing';
import Testimonials from '../components/Testimonials';
import Footer from '../components/Footer';


import {
  Figure1,
  Figure4,
  TiltedCardImage3,
  Rectangle1,
  Container1
} from '../assets/images';

export default function Home() {
  return (
    <div className="bg-gradient-to-b from-white via-[#f7f3fb] to-white">
      <main className="max-w-[1100px] mx-auto px-6 lg:px-8">
        <Hero />
        <section className="flex flex-col items-center justify-center min-h-screen bg-gray-50 py-10">
          <h1 className="text-3xl font-bold mb-6">Unlock the full powere of your media library</h1>

          <img src={Container1} alt="Container" className="w-96 mb-4 rounded-lg shadow-md" />
          <img src={Figure1} alt="Figure 1" className="w-64 mb-4 rounded-lg shadow-md" />
          <img src={Figure4} alt="Figure 4" className="w-64 mb-4 rounded-lg shadow-md" />
          <img src={TiltedCardImage3} alt="Tilted Card 3" className="w-64 mb-4 rounded-lg shadow-md" />
          <img src={Rectangle1} alt="Rectangle 1" className="w-64 mb-4 rounded-lg shadow-md" />
        </section>

        <FeaturesGrid />
        <HowItWorks />
        <Testimonials />
        <Pricing />
      </main>
      <Footer />
    </div>
  );
}
