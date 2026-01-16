
import React from 'react';
import { Heart, ShoppingBag } from 'lucide-react';

interface NavbarProps {
  onShopClick: () => void;
}

const Navbar: React.FC<NavbarProps> = ({ onShopClick }) => {
  return (
    <nav className="fixed w-full z-50 bg-white/80 backdrop-blur-md border-b border-orange-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <div className="flex items-center space-x-2">
            <div className="p-2 bg-orange-100 rounded-full">
              <Heart className="w-5 h-5 text-orange-600 fill-current" />
            </div>
            <span className="text-2xl font-serif font-bold tracking-tight text-gray-900">SoulPetsUS</span>
          </div>
          
          <div className="hidden md:flex items-center space-x-12 text-sm font-medium text-gray-600 tracking-wide uppercase">
            <a href="#" className="hover:text-orange-600 transition-colors">Our Story</a>
            <a href="#" className="hover:text-orange-600 transition-colors">Memorials</a>
            <a href="#" className="hover:text-orange-600 transition-colors">Gift Cards</a>
          </div>

          <div className="flex items-center space-x-6">
            <button 
              onClick={onShopClick}
              className="bg-gray-900 text-white px-8 py-3 rounded-full text-sm font-semibold hover:bg-gray-800 transition-all shadow-lg hover:shadow-xl active:scale-95"
            >
              Start Creating
            </button>
            <button className="p-2 text-gray-600 hover:text-orange-600 transition-colors relative">
              <ShoppingBag className="w-6 h-6" />
              <span className="absolute top-0 right-0 w-4 h-4 bg-orange-600 text-white text-[10px] flex items-center justify-center rounded-full">0</span>
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
