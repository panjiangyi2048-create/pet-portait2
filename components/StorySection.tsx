
import React from 'react';

const StorySection: React.FC = () => {
  return (
    <section className="py-24 bg-[#fdfbf7]">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
          <div className="space-y-6">
            <h2 className="text-3xl md:text-5xl font-serif text-gray-900 leading-tight">
              To the ones who taught us<br />
              <span className="italic text-orange-800 font-normal">the true meaning of love</span>
            </h2>
            
            <p className="text-lg text-gray-700 leading-relaxed font-light">
              "We all know the painful truth: their lives are far shorter than ours."
            </p>
            
            <p className="text-lg text-gray-700 leading-relaxed font-light">
              The inspiration for this brand came when I looked at my aging Golden Retriever. His muzzle had turned white, and his steps grew slow. I scrolled through thousands of photos on my phone, but none truly captured that specific look he gave me—the one that felt like home.
            </p>

            <blockquote className="border-l-4 border-orange-200 pl-6 py-2 italic text-gray-600 text-xl">
              "Photos can be lost, and digital clouds can fade. In this fast-paced age, we have so few things that truly last."
            </blockquote>

            <p className="text-lg text-gray-700 leading-relaxed font-light">
              We refuse to just do "image processing." We are a group of pet owners fighting against time. We pick up the brush not just to copy a photograph, but to <span className="font-bold text-gray-900">Capture Their Soul</span>.
            </p>
          </div>

          <div className="relative">
            <div className="aspect-[3/4] rounded-3xl overflow-hidden shadow-inner bg-gray-100 grainy">
              <img 
                src="https://images.unsplash.com/photo-1516733725897-1aa73b87c8e8?auto=format&fit=crop&q=80&w=800" 
                alt="Artist painting a cat" 
                className="w-full h-full object-cover mix-blend-multiply opacity-90"
              />
            </div>
            <div className="absolute -bottom-8 -left-8 bg-white p-8 rounded-2xl shadow-xl max-w-xs border border-orange-50">
              <p className="font-serif text-2xl text-orange-900 mb-2">Our Promise</p>
              <p className="text-sm text-gray-600">Turning that one fleeting look into an eternal masterpiece on your wall. This is our promise to them, and to you.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default StorySection;
