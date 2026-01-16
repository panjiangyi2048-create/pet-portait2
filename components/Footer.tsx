
import React from 'react';
import { Instagram, Facebook, Twitter, Heart } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-white border-t border-gray-100 pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-20">
          <div className="col-span-1 md:col-span-1 space-y-6">
            <div className="flex items-center space-x-2">
              <div className="p-2 bg-orange-100 rounded-full">
                <Heart className="w-5 h-5 text-orange-600 fill-current" />
              </div>
              <span className="text-2xl font-serif font-bold tracking-tight text-gray-900">SoulPetsUS</span>
            </div>
            <p className="text-sm text-gray-500 leading-relaxed">
              Capture Their Soul. Keep Them Forever. We believe every pet is a family member whose memory deserves to be turned into a masterpiece.
            </p>
            <div className="flex space-x-4">
              <Instagram className="w-5 h-5 text-gray-400 hover:text-orange-600 cursor-pointer transition-colors" />
              <Facebook className="w-5 h-5 text-gray-400 hover:text-orange-600 cursor-pointer transition-colors" />
              <Twitter className="w-5 h-5 text-gray-400 hover:text-orange-600 cursor-pointer transition-colors" />
            </div>
          </div>
          
          <div>
            <h4 className="text-xs font-bold uppercase tracking-widest text-gray-900 mb-6">Shop</h4>
            <ul className="space-y-4 text-sm text-gray-500">
              <li><a href="#" className="hover:text-orange-600">Custom Portraits</a></li>
              <li><a href="#" className="hover:text-orange-600">Memorial Plaques</a></li>
              <li><a href="#" className="hover:text-orange-600">Gift Vouchers</a></li>
              <li><a href="#" className="hover:text-orange-600">Framing Service</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-bold uppercase tracking-widest text-gray-900 mb-6">Support</h4>
            <ul className="space-y-4 text-sm text-gray-500">
              <li><a href="#" className="hover:text-orange-600">Track My Order</a></li>
              <li><a href="#" className="hover:text-orange-600">Shipping Info</a></li>
              <li><a href="#" className="hover:text-orange-600">Returns Policy</a></li>
              <li><a href="#" className="hover:text-orange-600">FAQ</a></li>
            </ul>
          </div>

          <div className="bg-orange-50/50 p-8 rounded-3xl border border-orange-100">
            <h4 className="text-sm font-bold text-gray-900 mb-4">Join our family</h4>
            <p className="text-xs text-gray-500 mb-6">Get 10% off your first order and stories of pets that touched our lives.</p>
            <form className="space-y-3">
              <input 
                type="email" 
                placeholder="Email Address" 
                className="w-full px-4 py-3 rounded-full border border-gray-200 text-xs focus:ring-1 focus:ring-orange-500 outline-none"
              />
              <button className="w-full bg-gray-900 text-white py-3 rounded-full text-xs font-bold uppercase tracking-widest hover:bg-gray-800 transition-colors">
                Subscribe
              </button>
            </form>
          </div>
        </div>
        
        <div className="border-t border-gray-100 pt-10 flex flex-col md:row items-center justify-between gap-6">
          <p className="text-xs text-gray-400">
            &copy; {new Date().getFullYear()} SoulPetsUS Artworks Inc. All rights reserved.
          </p>
          <div className="flex items-center space-x-6">
            <img src="https://upload.wikimedia.org/wikipedia/commons/b/b5/PayPal.svg" className="h-4 opacity-50 grayscale" alt="PayPal" />
            <img src="https://upload.wikimedia.org/wikipedia/commons/5/5e/Visa_Inc._logo.svg" className="h-4 opacity-50 grayscale" alt="Visa" />
            <img src="https://upload.wikimedia.org/wikipedia/commons/2/2a/Mastercard-logo.svg" className="h-6 opacity-50 grayscale" alt="Mastercard" />
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
