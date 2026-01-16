
import React from 'react';
import { ArrowRight } from 'lucide-react';

interface HeroProps {
  onStart: () => void;
}

const Hero: React.FC<HeroProps> = ({ onStart }) => {
  return (
    <section className="relative h-screen flex items-center pt-20 overflow-hidden bg-[#faf8f4]">
      {/* Background Decor */}
      <div className="absolute top-20 right-[-10%] w-[600px] h-[600px] bg-orange-100/50 rounded-full blur-3xl -z-10" />
      <div className="absolute bottom-[-10%] left-[-5%] w-[400px] h-[400px] bg-blue-50/50 rounded-full blur-3xl -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full flex flex-col lg:flex-row items-center gap-16">
        <div className="flex-1 text-center lg:text-left">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-orange-50 border border-orange-100 text-orange-700 text-xs font-bold uppercase tracking-widest mb-6">
            <span className="w-2 h-2 rounded-full bg-orange-600 animate-pulse" />
            <span>We Understand Your Pet Best</span>
          </div>
          
          <h1 className="text-5xl md:text-7xl font-serif text-gray-900 mb-8 leading-[1.1]">
            Capture Their Soul.<br />
            <span className="text-orange-800 italic">Keep Them Forever.</span>
          </h1>
          
          <p className="text-xl text-gray-600 mb-10 max-w-xl leading-relaxed">
            Because their lives are too short, their memories deserve to be preserved as hand-crafted art. Turn your phone's snapshots into a legacy of love.
          </p>

          <div className="flex flex-col sm:flex-row items-center gap-4 justify-center lg:justify-start">
            <button 
              onClick={onStart}
              className="w-full sm:w-auto px-10 py-5 bg-gray-900 text-white rounded-full text-lg font-semibold hover:bg-gray-800 transition-all flex items-center justify-center group"
            >
              Order Portrait
              <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>
            <button className="w-full sm:w-auto px-10 py-5 border-2 border-gray-200 text-gray-800 rounded-full text-lg font-semibold hover:border-gray-400 transition-all">
              View Gallery
            </button>
          </div>
          
          <div className="mt-12 flex items-center justify-center lg:justify-start space-x-6 grayscale opacity-60">
            <div className="flex flex-col items-center lg:items-start">
              <span className="text-2xl font-bold text-gray-900">12k+</span>
              <span className="text-xs uppercase tracking-tighter">Portraits Created</span>
            </div>
            <div className="w-px h-8 bg-gray-300" />
            <div className="flex flex-col items-center lg:items-start">
              <span className="text-2xl font-bold text-gray-900">4.9/5</span>
              <span className="text-xs uppercase tracking-tighter">Customer Rating</span>
            </div>
          </div>
        </div>

        <div className="flex-1 relative">
          <div className="relative z-10 rounded-2xl overflow-hidden shadow-2xl border-[12px] border-white transform rotate-2 hover:rotate-0 transition-all duration-700">
            <img 
              src="https://images.unsplash.com/photo-1544568100-847a948585b9?auto=format&fit=crop&q=80&w=800" 
              alt="Golden Retriever Portrait" 
              className="w-full h-auto"
            />
          </div>
          <div className="absolute top-[-20px] left-[-20px] z-0 rounded-2xl overflow-hidden shadow-xl border-8 border-white transform -rotate-6 w-48 hidden md:block">
            <img 
              src="https://images.unsplash.com/photo-1517849845537-4d257902454a?auto=format&fit=crop&q=80&w=300" 
              alt="Dog" 
              className="w-full"
            />
          </div>
          <div className="absolute bottom-[-30px] right-[-10px] z-20 bg-white p-4 rounded-xl shadow-lg border border-orange-50 max-w-[200px] hidden md:block">
            <p className="text-xs italic text-gray-500 mb-2">"It captures that exact look he used to give me every morning."</p>
            <p className="text-[10px] font-bold uppercase text-gray-900">— Sarah & Cooper</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
