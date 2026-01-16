
import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import StorySection from './components/StorySection';
import GallerySection from './components/GallerySection';
import ProductCustomizer from './components/ProductCustomizer';
import Footer from './components/Footer';
import { BackgroundOption } from './types';
import { BACKGROUNDS } from './constants';

const App: React.FC = () => {
  const [selectedBackground, setSelectedBackground] = useState<BackgroundOption>(BACKGROUNDS[0]);

  const scrollToCustomizer = (bg?: BackgroundOption) => {
    if (bg) {
      setSelectedBackground(bg);
    }
    setTimeout(() => {
      document.getElementById('customizer')?.scrollIntoView({ behavior: 'smooth' });
    }, 100);
  };

  return (
    <div className="min-h-screen flex flex-col overflow-x-hidden">
      <Navbar onShopClick={() => scrollToCustomizer()} />
      
      <main className="flex-grow">
        <Hero onStart={() => scrollToCustomizer()} />
        
        <StorySection />

        <GallerySection onSelectStyle={scrollToCustomizer} />
        
        <div id="customizer" className="py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-serif text-gray-900 mb-4">
                Create Your Heirloom
              </h2>
              <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                Follow our step-by-step process to capture the soul of your best friend.
              </p>
            </div>
            
            <ProductCustomizer initialBackground={selectedBackground} />
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default App;
