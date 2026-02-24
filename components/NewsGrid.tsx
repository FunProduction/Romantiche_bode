import React from 'react';
import { useArticles } from '../context/ArticleContext';
import { Clock } from 'lucide-react';
import { Link } from '../Router';

export const NewsGrid: React.FC = () => {
  const { articles } = useArticles();

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
      {articles.map((article) => (
        <Link 
          key={article.id} 
          to={`/artikel/${article.id}`}
          className="bg-white rounded-xl shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300 overflow-hidden border border-rose-50 flex flex-col cursor-pointer group"
        >
          <div className="relative h-48 overflow-hidden">
            <img 
              src={article.imageUrl} 
              alt={article.title}
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
            />
            <div className="absolute top-4 left-4">
               <span className="bg-white/90 backdrop-blur-sm text-rose-900 text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider shadow-sm">
                {article.category}
              </span>
            </div>
          </div>
          <div className="p-6 flex-grow flex flex-col">
            <div className="flex items-center gap-2 text-gray-400 text-xs mb-3">
               <Clock size={14} />
               <span>{article.date}</span>
               <span>•</span>
               <span>{article.author}</span>
            </div>
            <h3 className="text-xl font-serif font-bold text-gray-900 mb-3 group-hover:text-rose-600 transition-colors">
              {article.title}
            </h3>
            <p className="text-gray-600 text-sm leading-relaxed flex-grow line-clamp-3">
              {article.excerpt}
            </p>
            <div className="mt-4 pt-4 border-t border-gray-100">
               <span className="text-rose-600 text-sm font-bold uppercase tracking-wide group-hover:underline">
                 Lees Meer
               </span>
            </div>
          </div>
        </Link>
      ))}
    </div>
  );
};