import React, { useState } from 'react';
import { Link, useParams } from '../Router';
import { useArticles } from '../context/ArticleContext';
import { ArrowLeft, Clock, User, Facebook, Twitter, Linkedin, Copy, Check, ArrowRight } from 'lucide-react';

export const ArticleDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const [copied, setCopied] = useState(false);
  const { getArticle } = useArticles();
  
  const article = id ? getArticle(id) : undefined;

  // Fetch related articles objects
  const relatedArticles = article?.relatedArticleIds
    ?.map(relatedId => getArticle(relatedId))
    .filter(Boolean) || [];

  const handleShare = () => {
    const url = window.location.href;
    navigator.clipboard.writeText(url).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  };

  if (!article) {
    return (
      <div className="text-center py-24">
        <h2 className="text-2xl font-serif text-rose-900 mb-4">Artikel niet gevonden</h2>
        <Link to="/" className="text-rose-600 font-bold hover:underline">Terug naar Home</Link>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto space-y-12">
      <article className="bg-white rounded-2xl shadow-xl overflow-hidden border border-rose-50 animate-fade-in">
        <div className="relative h-[400px]">
          <img 
            src={article.imageUrl} 
            alt={article.title}
            className="w-full h-full object-cover"
          />
          <Link 
            to="/"
            className="absolute top-6 left-6 bg-white/90 backdrop-blur-md p-3 rounded-full text-gray-800 hover:text-rose-600 hover:bg-white transition-all shadow-md group"
          >
            <ArrowLeft size={24} className="group-hover:-translate-x-1 transition-transform" />
          </Link>
          <div className="absolute bottom-6 left-6">
             <span className="bg-rose-600 text-white text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider shadow-sm">
               {article.category}
             </span>
          </div>
        </div>

        <div className="p-8 md:p-12">
          <header className="mb-8">
            <h1 className="text-3xl md:text-5xl font-serif font-bold text-gray-900 mb-6 leading-tight">
              {article.title}
            </h1>
            
            <div className="flex flex-wrap items-center justify-between gap-4 py-6 border-y border-rose-100 text-sm text-gray-500">
              <div className="flex items-center gap-6">
                <div className="flex items-center gap-2">
                  <div className="bg-rose-100 p-2 rounded-full">
                    <User size={16} className="text-rose-600" />
                  </div>
                  <span className="font-medium text-gray-900">{article.author}</span>
                </div>
                <div className="flex items-center gap-2">
                   <Clock size={16} />
                   <span>{article.date}</span>
                </div>
              </div>
              
              <div className="flex items-center gap-3">
                <span className="uppercase tracking-widest text-xs font-bold text-gray-400">Delen</span>
                <button 
                  onClick={handleShare}
                  className="p-2 hover:bg-rose-50 rounded-full text-gray-400 hover:text-rose-600 transition-colors relative group"
                  title="Kopieer link"
                >
                  {copied ? <Check size={18} className="text-green-500" /> : <Copy size={18} />}
                  {copied && (
                    <span className="absolute -top-8 left-1/2 -translate-x-1/2 bg-gray-800 text-white text-xs py-1 px-2 rounded shadow-lg whitespace-nowrap">
                      Gekopieerd!
                    </span>
                  )}
                </button>
                <button className="p-2 hover:bg-rose-50 rounded-full text-gray-400 hover:text-rose-600 transition-colors">
                  <Facebook size={18} />
                </button>
                <button className="p-2 hover:bg-rose-50 rounded-full text-gray-400 hover:text-rose-600 transition-colors">
                  <Twitter size={18} />
                </button>
              </div>
            </div>
          </header>

          <div className="prose prose-lg prose-rose max-w-none">
            <p className="text-xl text-gray-600 leading-relaxed font-serif italic mb-8 border-l-4 border-rose-300 pl-4">
              {article.excerpt}
            </p>
            <div className="text-gray-800 leading-8 whitespace-pre-wrap font-serif">
              {article.content}
            </div>
          </div>

          <div className="mt-12 pt-8 border-t border-rose-100 flex justify-center">
             <Link 
               to="/"
               className="text-rose-600 font-bold hover:text-rose-700 flex items-center gap-2 px-6 py-3 rounded-full border border-rose-200 hover:border-rose-400 transition-all"
             >
               <ArrowLeft size={18} />
               Terug naar overzicht
             </Link>
          </div>
        </div>
      </article>

      {relatedArticles.length > 0 && (
        <section className="border-t-2 border-rose-100 pt-12">
          <div className="flex items-center gap-3 mb-8">
            <div className="h-1 w-12 bg-rose-500 rounded-full"></div>
            <h3 className="text-2xl font-serif font-bold text-gray-900">Lees ook...</h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {relatedArticles.map(related => (
               related ? (
                <Link 
                  key={related.id} 
                  to={`/artikel/${related.id}`}
                  className="group block bg-white rounded-xl shadow-sm border border-rose-50 overflow-hidden hover:shadow-lg transition-all"
                >
                  <div className="h-40 overflow-hidden">
                    <img 
                      src={related.imageUrl} 
                      alt={related.title} 
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                  </div>
                  <div className="p-5">
                    <span className="text-xs font-bold text-rose-600 uppercase tracking-wide">{related.category}</span>
                    <h4 className="font-serif font-bold text-gray-900 mt-2 mb-2 group-hover:text-rose-700 transition-colors line-clamp-2">
                      {related.title}
                    </h4>
                    <div className="flex items-center text-rose-500 text-sm font-bold gap-1 group-hover:gap-2 transition-all">
                      Lees artikel <ArrowRight size={14} />
                    </div>
                  </div>
                </Link>
               ) : null
            ))}
          </div>
        </section>
      )}
    </div>
  );
};