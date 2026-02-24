import React from 'react';
import { Link, useParams } from '../Router';
import { useArticles } from '../context/ArticleContext';
import { Clock } from 'lucide-react';

export const CategoryPage: React.FC = () => {
  const { category } = useParams<{ category: string }>();
  const { articles, heroArticle } = useArticles();
  
  const allArticles = [heroArticle, ...articles];
  
  const filteredArticles = allArticles.filter(a => 
    a.category.toLowerCase().includes(category?.toLowerCase() || '') ||
    (category?.toLowerCase() === 'liefdesverhalen' && a.category === 'Hartverwarmend')
  );

  return (
    <div className="space-y-12 animate-fade-in">
      <div className="text-center py-12 bg-rose-50 rounded-2xl border border-rose-100">
        <h1 className="text-4xl font-serif font-bold text-rose-900 mb-4">{category}</h1>
        <p className="text-gray-600 max-w-2xl mx-auto">
          Ontdek onze verzameling artikelen over {category?.toLowerCase()}.
        </p>
      </div>

      {filteredArticles.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredArticles.map((article) => (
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
      ) : (
        <div className="text-center py-12">
          <p className="text-gray-500 text-lg">Nog geen artikelen in deze categorie.</p>
          <Link to="/" className="text-rose-600 font-bold hover:underline mt-4 inline-block">Bekijk al het nieuws</Link>
        </div>
      )}
    </div>
  );
};