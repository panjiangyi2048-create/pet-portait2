
import React from 'react';
import { BackgroundOption } from '../types';
import { BACKGROUNDS } from '../constants';
import { Heart, Sparkles, ChevronRight } from 'lucide-react';

interface GallerySectionProps {
  onSelectStyle: (bg: BackgroundOption) => void;
}

const GALLERY_ITEMS = [
  {
    bgId: 'm1', // Morning Walk
    petName: 'Cooper',
    tag: 'The Adventurer',
    quote: 'Perfect for the dog who lived for the trails.',
    image: 'https://images.unsplash.com/photo-1537151608828-ea2b11777ee8?auto=format&fit=crop&q=80&w=800',
    category: 'The Minimalist'
  },
  {
    bgId: 'w2', // Ethereal Mist
    petName: 'Luna',
    tag: 'A Dreamy Soul',
    quote: 'Capturing her quiet, mysterious elegance.',
    image: 'https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?auto=format&fit=crop&q=80&w=800',
    category: 'Watercolor Dream'
  },
  {
    bgId: 'mem1', // Golden Hour
    petName: 'Max',
    tag: 'Our Eternal Light',
    quote: 'For the companion who was our sunshine.',
    image: 'https://images.unsplash.com/photo-1583511655857-d19b40a7a54e?auto=format&fit=crop&q=80&w=800',
    category: 'Heavenly Memorial'
  },
  {
    bgId: 'b1', // Garden Guardian
    petName: 'Bella',
    tag: 'Nature Lover',
    quote: 'She spent every afternoon guarding the roses.',
    image: 'https://images.unsplash.com/photo-1543466835-00a7907e9de1?auto=format&fit=crop&q=80&w=800',
    category: 'The Botanical'
  },
  {
    bgId: 'a1', // The Goofball
    petName: 'Rocky',
    tag: 'Pure Energy',
    quote: 'A portrait as vibrant as his personality.',
    image: 'https://images.unsplash.com/photo-1534361960057-19889db9621e?auto=format&fit=crop&q=80&w=800',
    category: 'The Abstract'
  }
];

const GallerySection: React.FC<GallerySectionProps> = ({ onSelectStyle }) => {
  return (
    <section className="py-24 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div className="max-w-2xl">
            <h2 className="text-4xl md:text-5xl font-serif text-gray-900 mb-6">
              Choose the Style that<br />
              <span className="italic text-orange-800">Speaks Their Truth</span>
            </h2>
            <p className="text-lg text-gray-600 font-light">
              Every pet has a unique energy. Browse our most-loved artistic styles to find the one that truly captures their essence.
            </p>
          </div>
          <div className="flex items-center space-x-2 text-sm font-bold uppercase tracking-widest text-orange-600 border-b-2 border-orange-100 pb-1 cursor-pointer hover:border-orange-600 transition-all">
            <span>View All Styles</span>
            <ChevronRight className="w-4 h-4" />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {GALLERY_ITEMS.map((item, idx) => {
            const bgOption = BACKGROUNDS.find(b => b.id === item.bgId);
            return (
              <div 
                key={item.bgId} 
                className={`group relative flex flex-col ${idx === 1 ? 'lg:mt-12' : idx === 4 ? 'lg:-mt-12' : ''}`}
              >
                <div className="relative aspect-[4/5] rounded-[2.5rem] overflow-hidden shadow-xl border-8 border-white group-hover:shadow-2xl transition-all duration-500 grainy">
                  {/* Backdrop Color Simulation */}
                  <div 
                    className="absolute inset-0 opacity-80" 
                    style={{ background: bgOption?.colorCode }}
                  />
                  
                  {/* Portrait Case Image */}
                  <img 
                    src={item.image} 
                    alt={item.petName} 
                    className="absolute inset-0 w-full h-full object-cover mix-blend-multiply opacity-90 transition-transform duration-700 group-hover:scale-110"
                  />
                  
                  {/* High-end Badges */}
                  <div className="absolute top-6 left-6 flex flex-col gap-2">
                    <span className="px-3 py-1 bg-white/90 backdrop-blur-sm rounded-full text-[10px] font-bold uppercase tracking-widest text-gray-900 shadow-sm">
                      {item.category}
                    </span>
                    {item.bgId.startsWith('mem') && (
                      <span className="inline-flex items-center px-3 py-1 bg-orange-600 text-white rounded-full text-[10px] font-bold uppercase tracking-widest shadow-lg">
                        <Sparkles className="w-3 h-3 mr-1" /> Memorial
                      </span>
                    )}
                  </div>

                  {/* Hover Overlay */}
                  <div className="absolute inset-0 bg-gray-900/60 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col items-center justify-center p-8 text-center backdrop-blur-[2px]">
                    <Heart className="w-8 h-8 text-orange-500 fill-current mb-4 scale-0 group-hover:scale-100 transition-transform delay-100" />
                    <button 
                      onClick={() => bgOption && onSelectStyle(bgOption)}
                      className="bg-white text-gray-900 px-8 py-3 rounded-full text-sm font-bold uppercase tracking-widest hover:bg-orange-50 transition-colors shadow-xl"
                    >
                      Customize This Style
                    </button>
                  </div>
                </div>

                <div className="mt-8 px-4 space-y-2">
                  <div className="flex items-center justify-between">
                    <h3 className="text-2xl font-serif text-gray-900">{item.petName}</h3>
                    <span className="text-[10px] font-bold uppercase tracking-widest text-gray-400">{item.tag}</span>
                  </div>
                  <p className="text-sm text-gray-500 italic font-light leading-relaxed">
                    "{item.quote}"
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom Call to Action */}
        <div className="mt-24 p-12 rounded-[3rem] bg-orange-50/50 border border-orange-100 text-center relative overflow-hidden">
           <div className="absolute -right-20 -bottom-20 w-64 h-64 bg-white/40 rounded-full blur-3xl" />
           <p className="text-sm font-bold uppercase tracking-[0.3em] text-orange-800 mb-4">The SoulPetsUS Standard</p>
           <h3 className="text-3xl font-serif text-gray-900 mb-8 max-w-2xl mx-auto">
             Whether they're running through gardens or watching from the stars, we bring their essence back to your home.
           </h3>
           <div className="flex flex-wrap justify-center gap-12 grayscale opacity-40">
              <span className="text-sm font-bold tracking-widest uppercase">Hand-Painted</span>
              <span className="text-sm font-bold tracking-widest uppercase">Premium Cotton Canvas</span>
              <span className="text-sm font-bold tracking-widest uppercase">Eternal Memory Guarantee</span>
           </div>
        </div>
      </div>
    </section>
  );
};

export default GallerySection;
