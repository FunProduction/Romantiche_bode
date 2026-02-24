import React from 'react';
import { useArticles } from '../context/ArticleContext';
import { Clock, User } from 'lucide-react';
import { Link } from '../Router';

export const HeroSection: React.FC = () => {
  const { heroArticle } = useArticles();

  return (
    <Link 
      to={`/artikel/${heroArticle.id}`}
      className="block relative group overflow-hidden rounded-2xl shadow-xl cursor-pointer"
    >
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent z-10" />
      <img 
        src={heroArticle.imageUrl} 
        alt={heroArticle.title}
        className="w-full h-[500px] object-cover transition-transform duration-700 group-hover:scale-105"
      />
      <div className="absolute bottom-0 left-0 right-0 p-8 z-20 text-white">
        <span className="inline-block bg-rose-600 text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider mb-3">
          {heroArticle.category}
        </span>
        <h2 className="text-4xl md:text-5xl font-serif font-bold mb-4 leading-tight group-hover:underline decoration-rose-400 decoration-2 underline-offset-4">
          {heroArticle.title}
        </h2>
        <p className="text-lg text-rose-100 max-w-2xl mb-6 font-light">
          {heroArticle.excerpt}
        </p>
        <div className="flex items-center gap-6 text-sm font-medium text-rose-200">
          <div className="flex items-center gap-2">
            <User size={16} />
            {heroArticle.author}
          </div>
          <div className="flex items-center gap-2">
            <Clock size={16} />
            {heroArticle.date}
          </div>
        </div>
      </div>
    </Link>
  );
};