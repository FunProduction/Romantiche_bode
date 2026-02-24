import React from 'react';
import { Heart, Lock } from 'lucide-react';
import { Link } from '../Router';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-gray-900 text-white py-12 border-t border-rose-900">
      <div className="container mx-auto px-4">
        <div className="flex flex-col items-center justify-center text-center">
          <div className="flex items-center gap-2 mb-6">
            <Heart className="text-rose-500 fill-rose-500" size={24} />
            <span className="text-2xl font-serif font-bold">De Romantische Bode</span>
          </div>
          
          <div className="flex gap-6 mb-8 text-gray-400 text-sm">
            <a href="#" className="hover:text-rose-400 transition-colors">Over Ons</a>
            <a href="#" className="hover:text-rose-400 transition-colors">Adverteren</a>
            <a href="#" className="hover:text-rose-400 transition-colors">Contact</a>
            <a href="#" className="hover:text-rose-400 transition-colors">Privacy</a>
          </div>
          
          <div className="flex flex-col items-center gap-4">
             <p className="text-gray-600 text-sm">
              © {new Date().getFullYear()} De Romantische Bode. Gemaakt met liefde en code.
             </p>
             <Link to="/admin" className="text-gray-800 hover:text-gray-700 transition-colors" title="Admin">
               <Lock size={12} />
             </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};