
import React, { useState, useEffect, useRef } from 'react';
import { Upload, Camera, Trash2, Check, Star, Sparkles, MessageSquare, Palette, Type as TypeIcon, Heart, Info, ChevronRight, Wand2, Loader2 } from 'lucide-react';
import { BackgroundOption, BackgroundType, FontType, AngelicTouch, CustomizationState } from '../types';
import { BACKGROUNDS, DEDICATION_PRESETS } from '../constants';

interface ProductCustomizerProps {
  initialBackground?: BackgroundOption;
}

const ProductCustomizer: React.FC<ProductCustomizerProps> = ({ initialBackground }) => {
  const [state, setState] = useState<CustomizationState>({
    petName: '',
    dedication: '',
    font: FontType.HANDWRITTEN,
    background: initialBackground || BACKGROUNDS[0],
    angelicTouch: AngelicTouch.NONE,
    includeToy: false,
    petImage: null,
    toyImage: null,
  });

  const [activeTab, setActiveTab] = useState<'photo' | 'background' | 'details' | 'extras'>('background');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const toyInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (initialBackground) {
      setState(prev => ({ ...prev, background: initialBackground }));
    }
  }, [initialBackground]);

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>, field: 'petImage' | 'toyImage') => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setState(prev => ({ ...prev, [field]: reader.result as string }));
      };
      reader.readAsDataURL(file);
    }
  };

  /**
   * Shopify Integration Logic
   * This sends the customization data to the parent window (Shopify)
   */
  const handleAddToCart = () => {
    if (!state.petImage) {
      setActiveTab('photo');
      alert("Please upload a photo of your pet first.");
      return;
    }

    setIsSubmitting(true);

    const payload = {
      "Pet Name": state.petName || "Unnamed Soul",
      "Dedication": state.dedication || "No dedication",
      "Style": state.background.name,
      "Font": state.font,
      "Angelic Touch": state.angelicTouch,
      "Include Toy": state.includeToy ? "Yes" : "No",
      "_PetImageBase64": state.petImage, // Hidden property (starts with underscore)
      "_ToyImageBase64": state.toyImage || "None"
    };

    // Communicating with Shopify Parent Window
    window.parent.postMessage({
      type: 'ADD_TO_CART',
      payload: payload
    }, '*');

    // Simulate local success for standalone demo
    setTimeout(() => {
      console.log("Customization sent to Shopify:", payload);
      setIsSubmitting(false);
    }, 1500);
  };

  const categories = [
    { id: BackgroundType.MINIMALIST, title: 'The Minimalist', subtitle: 'Pure Color Series - To highlight their soul' },
    { id: BackgroundType.WATERCOLOR, title: 'The Watercolor Dream', subtitle: 'Watercolor Series - Dreamy & Ethereal memories' },
    { id: BackgroundType.ABSTRACT, title: 'The Abstract Shapes', subtitle: 'Geometric Series - For the playful goofball' },
    { id: BackgroundType.BOTANICAL, title: 'The Botanical', subtitle: 'Nature Series - For the nature lovers' },
    { id: BackgroundType.MEMORIAL, title: 'Heavenly Memorial', subtitle: 'Heaven Series - Forever Watching Over You' },
    { id: BackgroundType.CUSTOM, title: 'Original Background', subtitle: 'Use Original Photo - Keep a specific moment' },
  ];

  return (
    <div className="flex flex-col xl:flex-row gap-12 items-start">
      {/* Preview Section */}
      <div className="w-full xl:w-[45%] sticky top-28">
        <div className="relative rounded-[2.5rem] overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.1)] bg-white border-[16px] border-white ring-1 ring-gray-100 aspect-[4/5] flex flex-col items-center justify-center grainy group">
          <div 
            className="absolute inset-0 transition-all duration-1000 ease-in-out" 
            style={{ 
              background: state.background.colorCode,
              backgroundSize: 'cover',
              opacity: 0.95
            }} 
          />
          
          <div className="relative z-10 w-full h-full flex flex-col items-center justify-center p-12 text-center">
            {state.petImage ? (
              <div className="relative">
                <img 
                  src={state.petImage} 
                  alt="Pet Preview" 
                  className="max-h-[65%] w-auto object-contain rounded-xl shadow-sm mix-blend-multiply transition-transform group-hover:scale-105 duration-700"
                />
                {state.angelicTouch === AngelicTouch.WINGS && (
                   <div className="absolute top-[5%] left-[-20%] w-[140%] h-full opacity-40 pointer-events-none -z-10 animate-pulse">
                      <Sparkles className="w-full h-full text-white" />
                   </div>
                )}
              </div>
            ) : (
              <div className="w-56 h-56 rounded-full border-2 border-dashed border-gray-200 flex flex-col items-center justify-center bg-white/60 backdrop-blur-md shadow-inner transition-transform group-hover:scale-110">
                <Camera className="w-14 h-14 text-gray-300 mb-4" />
                <span className="text-[10px] text-gray-400 font-bold uppercase tracking-[0.2em]">Upload Soul Photo</span>
              </div>
            )}

            {state.angelicTouch === AngelicTouch.HALO && (
              <div className="absolute top-[12%] left-1/2 -translate-x-1/2 w-40 h-10 border-[3px] border-yellow-200/40 rounded-[100%] blur-[2px] z-20 animate-[bounce_3s_infinite]" />
            )}

            <div className="mt-10 space-y-3 relative z-20">
              <h3 className={`text-4xl md:text-6xl text-gray-800 transition-all ${
                state.font === FontType.SERIF ? 'font-serif' : 
                state.font === FontType.SCRIPT ? 'font-light italic' : 
                'font-serif italic'
              }`}>
                {state.petName || 'Their Name'}
              </h3>
              {state.dedication && (
                <p className="text-base text-gray-600 max-w-sm mx-auto italic font-light opacity-80">
                  "{state.dedication}"
                </p>
              )}
            </div>

            {state.includeToy && state.toyImage && (
              <div className="absolute bottom-10 right-10 w-28 h-28 rounded-3xl border-4 border-white shadow-2xl overflow-hidden transform rotate-12 transition-all hover:rotate-0 hover:scale-110">
                <img src={state.toyImage} alt="Toy" className="w-full h-full object-cover" />
              </div>
            )}
          </div>
        </div>
        
        <div className="mt-8 flex items-center justify-between px-6 py-4 bg-orange-50/50 rounded-2xl border border-orange-100/50 backdrop-blur-sm">
           <div className="flex items-center space-x-3">
              <Heart className="w-5 h-5 text-orange-600 fill-current" />
              <p className="text-sm font-medium text-orange-900">Handcrafted by master artists in 3-5 days.</p>
           </div>
           <div className="flex -space-x-2">
              {[1,2,3,4].map(i => (
                <img key={i} src={`https://picsum.photos/seed/${i+100}/32/32`} className="w-8 h-8 rounded-full border-2 border-white object-cover" />
              ))}
           </div>
        </div>
      </div>

      {/* Control Section */}
      <div className="flex-1 w-full space-y-12">
        <div className="grid grid-cols-4 gap-2 bg-gray-50 p-2 rounded-2xl border border-gray-100">
          {[
            { id: 'photo', icon: Camera, label: 'Memory' },
            { id: 'background', icon: Palette, label: 'Spirit' },
            { id: 'details', icon: TypeIcon, label: 'Identity' },
            { id: 'extras', icon: Sparkles, label: 'Final' },
          ].map(step => (
            <button
              key={step.id}
              onClick={() => setActiveTab(step.id as any)}
              className={`flex flex-col items-center py-4 rounded-xl transition-all ${
                activeTab === step.id ? 'bg-white shadow-sm text-gray-900' : 'text-gray-400 hover:text-gray-600'
              }`}
            >
              <step.icon className={`w-5 h-5 mb-2 ${activeTab === step.id ? 'text-orange-600' : ''}`} />
              <span className="text-[10px] font-bold uppercase tracking-widest">{step.label}</span>
            </button>
          ))}
        </div>

        {activeTab === 'background' && (
          <div className="space-y-16 animate-in fade-in slide-in-from-bottom-4 duration-700 pb-10">
            <div className="border-l-4 border-orange-600 pl-6">
              <h3 className="text-3xl font-serif text-gray-900 mb-2">Select a Backdrop for Their Soul</h3>
              <p className="text-gray-500 font-light italic">Choose the feeling that represents their unique personality.</p>
            </div>

            {categories.map(category => (
              <section key={category.id} className="space-y-6">
                <div className="flex flex-col">
                  <h4 className="text-lg font-serif text-gray-800">{category.title}</h4>
                  <p className="text-xs font-bold uppercase tracking-[0.1em] text-orange-400">{category.subtitle}</p>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {BACKGROUNDS.filter(bg => bg.type === category.id).map(bg => (
                    <button
                      key={bg.id}
                      onClick={() => setState(prev => ({ ...prev, background: bg }))}
                      className={`relative group p-6 rounded-3xl border-2 transition-all text-left flex items-center space-x-6 ${
                        state.background.id === bg.id 
                          ? 'border-gray-900 bg-gray-50 shadow-xl scale-[1.02]' 
                          : 'border-gray-100 hover:border-gray-300 hover:bg-white'
                      }`}
                    >
                      <div 
                        className="w-20 h-20 rounded-2xl flex-shrink-0 shadow-lg group-hover:rotate-3 transition-transform duration-500 overflow-hidden" 
                        style={{ background: bg.colorCode, backgroundSize: 'cover' }} 
                      >
                         {category.id === BackgroundType.WATERCOLOR && <div className="w-full h-full opacity-30 mix-blend-overlay bg-[url('https://www.transparenttextures.com/patterns/p6.png')]" />}
                      </div>
                      <div className="flex-grow">
                        <p className="text-base font-bold text-gray-900 flex items-center">
                          {bg.name}
                          {state.background.id === bg.id && <Check className="ml-2 w-4 h-4 text-orange-600" />}
                        </p>
                        <p className="text-sm text-gray-500 mt-1 leading-snug">
                          {bg.description}
                        </p>
                      </div>
                    </button>
                  ))}
                </div>
              </section>
            ))}
          </div>
        )}

        {activeTab === 'photo' && (
          <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
            <div className="border-l-4 border-gray-900 pl-6">
              <h3 className="text-3xl font-serif text-gray-900 mb-2">Upload a Memory</h3>
              <p className="text-gray-500 font-light">Don't worry about quality. We paint their soul, not just a picture.</p>
            </div>

            <div 
              onClick={() => fileInputRef.current?.click()}
              className="border-2 border-dashed border-gray-200 rounded-[2.5rem] p-24 flex flex-col items-center justify-center cursor-pointer hover:border-orange-200 hover:bg-orange-50/20 transition-all group relative"
            >
              <input type="file" ref={fileInputRef} onChange={(e) => handleImageUpload(e, 'petImage')} className="hidden" accept="image/*" />
              <div className="w-20 h-20 bg-orange-50 rounded-full flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <Upload className="w-8 h-8 text-orange-600" />
              </div>
              <p className="font-serif text-xl text-gray-800">Tap to browse your library</p>
              
              {state.petImage && (
                <div className="absolute inset-4 bg-white/95 rounded-[2rem] flex flex-col items-center justify-center p-8 text-center animate-in zoom-in-95">
                  <div className="w-16 h-16 bg-green-50 rounded-full flex items-center justify-center mb-4">
                    <Check className="w-8 h-8 text-green-600" />
                  </div>
                  <p className="text-lg font-bold text-gray-900 mb-1">Memory Captured</p>
                  <button className="text-xs font-bold uppercase tracking-widest text-orange-600 hover:underline">Change Photo</button>
                </div>
              )}
            </div>
          </div>
        )}

        {activeTab === 'details' && (
          <div className="space-y-12 animate-in fade-in slide-in-from-bottom-4 duration-700">
            <div className="border-l-4 border-gray-900 pl-6">
              <h3 className="text-3xl font-serif text-gray-900 mb-2">Names & Legacies</h3>
              <p className="text-gray-500 font-light italic">Define their identity on the canvas.</p>
            </div>

            <div className="space-y-10">
              <div className="space-y-4">
                <label className="text-xs font-bold uppercase tracking-widest text-gray-400">Pet's Name</label>
                <input 
                  type="text"
                  placeholder="e.g. Cooper"
                  className="w-full px-8 py-6 rounded-3xl border-2 border-gray-100 focus:border-gray-900 outline-none transition-all font-serif text-3xl placeholder:text-gray-200"
                  value={state.petName}
                  onChange={(e) => setState(prev => ({ ...prev, petName: e.target.value }))}
                />
              </div>

              <div className="space-y-6">
                <label className="text-xs font-bold uppercase tracking-widest text-gray-400">The Artist's Pen Style</label>
                <div className="grid grid-cols-3 gap-4">
                  {Object.values(FontType).map(font => (
                    <button
                      key={font}
                      onClick={() => setState(prev => ({ ...prev, font }))}
                      className={`p-8 rounded-[2rem] border-2 text-center transition-all ${
                        state.font === font ? 'border-gray-900 bg-gray-50 shadow-inner' : 'border-gray-100'
                      }`}
                    >
                      <span className={`text-3xl block mb-2 ${
                        font === FontType.SERIF ? 'font-serif' : 
                        font === FontType.SCRIPT ? 'italic' : 
                        'italic underline'
                      }`}>Abc</span>
                      <p className="text-[10px] font-bold uppercase text-gray-400">{font}</p>
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-4">
                <div className="flex justify-between items-center">
                   <label className="text-xs font-bold uppercase tracking-widest text-gray-400">Personal Dedication</label>
                   <button 
                     onClick={() => setState(prev => ({ ...prev, dedication: DEDICATION_PRESETS[Math.floor(Math.random()*DEDICATION_PRESETS.length)] }))}
                     className="text-[10px] font-bold text-orange-600 flex items-center hover:underline"
                   >
                     <Wand2 className="w-3 h-3 mr-1" /> Help me express my love
                   </button>
                </div>
                <textarea 
                  placeholder="Always on my mind, forever in my heart..."
                  className="w-full px-8 py-6 rounded-3xl border-2 border-gray-100 focus:border-gray-900 outline-none transition-all italic text-gray-600 bg-white"
                  rows={4}
                  value={state.dedication}
                  onChange={(e) => setState(prev => ({ ...prev, dedication: e.target.value }))}
                />
              </div>
            </div>
          </div>
        )}

        {activeTab === 'extras' && (
          <div className="space-y-12 animate-in fade-in slide-in-from-bottom-4 duration-700">
            <div className="border-l-4 border-orange-600 pl-6">
              <h3 className="text-3xl font-serif text-gray-900 mb-2">The Angelic Touches</h3>
              <p className="text-gray-500 font-light">"The Comfort of Art: A tribute to their eternal spirit."</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {Object.values(AngelicTouch).map(touch => (
                <button
                  key={touch}
                  onClick={() => setState(prev => ({ ...prev, angelicTouch: touch }))}
                  className={`flex flex-col items-center p-8 rounded-[2.5rem] border-2 transition-all ${
                    state.angelicTouch === touch ? 'border-orange-600 bg-orange-50/50' : 'border-gray-100'
                  }`}
                >
                  <div className="w-16 h-16 rounded-full bg-white shadow-sm flex items-center justify-center mb-4">
                    {touch === AngelicTouch.HALO ? <Star className="w-7 h-7 text-orange-400 fill-current" /> : 
                     touch === AngelicTouch.WINGS ? <Sparkles className="w-7 h-7 text-orange-400" /> : 
                     <Heart className="w-7 h-7 text-gray-200" />}
                  </div>
                  <span className="text-sm font-bold text-gray-800">{touch}</span>
                </button>
              ))}
            </div>

            <div className="p-10 rounded-[3rem] bg-gray-900 text-white relative overflow-hidden group">
               <div className="relative z-10 flex flex-col md:flex-row items-center gap-10">
                 <div className="flex-grow space-y-4">
                    <div className="flex items-center space-x-3">
                       <h4 className="font-serif text-3xl">The Favorite Toy</h4>
                       <span className="bg-orange-600 px-3 py-1 rounded-full text-[10px] font-bold">+$10</span>
                    </div>
                    <p className="text-gray-400 text-lg font-light leading-relaxed">
                      Include their favorite ragged stuffed animal or broken ball. It's the small things that define their soul.
                    </p>
                    <div className="flex items-center gap-6 pt-4">
                       <button 
                         onClick={() => setState(prev => ({ ...prev, includeToy: !prev.includeToy }))}
                         className={`px-10 py-4 rounded-full text-xs font-bold uppercase tracking-widest transition-all ${
                           state.includeToy ? 'bg-orange-600 shadow-xl' : 'bg-white text-gray-900 hover:bg-orange-50'
                         }`}
                       >
                         {state.includeToy ? 'Toy Included' : 'Add to Canvas'}
                       </button>
                       {state.includeToy && (
                         <button onClick={() => toyInputRef.current?.click()} className="text-xs font-bold text-gray-400 hover:text-white underline">
                           {state.toyImage ? 'Update Image' : 'Upload Image'}
                         </button>
                       )}
                       <input type="file" ref={toyInputRef} className="hidden" onChange={(e) => handleImageUpload(e, 'toyImage')} />
                    </div>
                 </div>
                 {state.toyImage && (
                    <div className="w-32 h-32 rounded-2xl overflow-hidden border-2 border-gray-800 shadow-2xl rotate-3">
                       <img src={state.toyImage} className="w-full h-full object-cover" />
                    </div>
                 )}
               </div>
            </div>
          </div>
        )}

        <div className="pt-10 border-t-2 border-gray-50 flex flex-col md:flex-row items-center justify-between gap-10">
          <div className="text-center md:text-left">
            <span className="text-[11px] font-bold uppercase tracking-[0.3em] text-gray-400 mb-2 block">Heirloom Investment</span>
            <div className="flex items-baseline space-x-3">
              <p className="text-5xl font-serif text-gray-900 leading-none">$129</p>
              <div className="flex flex-col">
                <span className="text-lg text-gray-400 line-through font-light">$189</span>
                <span className="text-[10px] font-bold text-green-600 uppercase">Save $60 Today</span>
              </div>
            </div>
          </div>
          
          <button 
            disabled={isSubmitting}
            onClick={handleAddToCart}
            className="w-full md:w-auto px-16 py-8 bg-gray-900 text-white rounded-[2rem] text-xl font-bold hover:bg-black transition-all shadow-[0_20px_40px_rgba(0,0,0,0.15)] active:scale-95 group relative overflow-hidden disabled:opacity-50"
          >
             <div className="absolute inset-0 bg-gradient-to-r from-orange-600/0 via-orange-600/10 to-orange-600/0 -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
             <span className="relative flex items-center justify-center">
                {isSubmitting ? (
                  <>
                    <Loader2 className="mr-3 w-6 h-6 animate-spin" />
                    Adding to Cart...
                  </>
                ) : (
                  <>
                    Preserve This Memory
                    <ChevronRight className="ml-3 w-6 h-6 group-hover:translate-x-1 transition-transform" />
                  </>
                )}
             </span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCustomizer;
