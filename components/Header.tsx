import React from 'react';
import { Heart } from 'lucide-react';
import { Link, useLocation } from '../Router';

export const Header: React.FC = () => {
  const location = useLocation();

  const isActive = (path: string) => {
    return location.pathname === path ? "text-rose-600 border-b-2 border-rose-600" : "hover:text-rose-600";
  };

  return (
    <header className="bg-white border-b border-rose-100 shadow-sm sticky top-0 z-50">
      <div className="container mx-auto px-4 py-4">
        <div className="flex justify-between items-center">
          <Link to="/" className="flex items-center gap-3 group">
            <div className="bg-rose-500 p-2 rounded-full text-white group-hover:animate-pulse transition-all">
              <Heart size={24} fill="currentColor" />
            </div>
            <h1 className="text-3xl font-serif font-bold text-gray-900 tracking-tight">
              De Romantische <span className="text-rose-600 italic">Bode</span>
            </h1>
          </Link>
          
          <nav className="hidden md:flex gap-8 text-sm font-medium text-gray-600 uppercase tracking-widest h-8 items-center">
            <Link to="/" className={`transition-colors ${isActive('/')}`}>Nieuws</Link>
            <Link to="/categorie/Liefdesverhalen" className={`transition-colors ${isActive('/categorie/Liefdesverhalen')}`}>Liefdesverhalen</Link>
            <Link to="/categorie/Relaties" className={`transition-colors ${isActive('/categorie/Relaties')}`}>Relaties</Link>
            <Link to="/categorie/Lifestyle" className={`transition-colors ${isActive('/categorie/Lifestyle')}`}>Lifestyle</Link>
          </nav>
          
          <button className="bg-rose-600 text-white px-6 py-2 rounded-full font-serif italic hover:bg-rose-700 transition-colors shadow-md hover:shadow-lg transform hover:-translate-y-0.5 transition-all">
            Abonneer
          </button>
        </div>
      </div>
    </header>
  );
};