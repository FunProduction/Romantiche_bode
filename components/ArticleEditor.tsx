import React, { useState, useEffect } from 'react';
import { useArticles } from '../context/ArticleContext';
import { useNavigate, useParams } from '../Router';
import { Article } from '../types';
import { Save, ArrowLeft, X } from 'lucide-react';

export const ArticleEditor: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { getArticle, addArticle, updateArticle, articles, heroArticle } = useArticles();
  
  const isNew = !id;

  // Combine all available articles for the selection list
  const allAvailableArticles = [heroArticle, ...articles].filter(a => a.id !== id);

  const [formData, setFormData] = useState<Article>({
    id: '',
    title: '',
    excerpt: '',
    content: '',
    author: '',
    category: '',
    date: new Date().toLocaleDateString('nl-NL', { day: 'numeric', month: 'long', year: 'numeric' }),
    imageUrl: '',
    relatedArticleIds: []
  });

  useEffect(() => {
    if (!isNew && id) {
      const article = getArticle(id);
      if (article) {
        setFormData(article);
      }
    } else {
      setFormData(prev => ({ ...prev, id: Date.now().toString() }));
    }
  }, [id, isNew]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    let success = false;
    // 1. Update Internal State (LocalStorage handles persistence automatically via Context)
    if (isNew) {
      success = await addArticle(formData);
    } else {
      success = await updateArticle(formData);
    }

    // 2. Navigate immediately without user needing to handle files
    if (success) {
      navigate('/admin/dashboard');
    } else {
      alert('Er is een fout opgetreden bij het opslaan. Probeer het opnieuw.');
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const addRelatedArticle = (articleId: string) => {
    if (!articleId) return;
    const currentRelated = formData.relatedArticleIds || [];
    if (currentRelated.length >= 3) return;
    if (currentRelated.includes(articleId)) return;

    setFormData({
      ...formData,
      relatedArticleIds: [...currentRelated, articleId]
    });
  };

  const removeRelatedArticle = (articleId: string) => {
    setFormData({
      ...formData,
      relatedArticleIds: (formData.relatedArticleIds || []).filter(id => id !== articleId)
    });
  };

  return (
    <div className="max-w-4xl mx-auto mb-12">
      <div className="flex items-center justify-between mb-8">
        <button onClick={() => navigate('/admin/dashboard')} className="flex items-center gap-2 text-gray-500 hover:text-rose-600">
          <ArrowLeft size={20} /> Terug
        </button>
        <h1 className="text-3xl font-serif font-bold text-gray-900">
          {isNew ? 'Nieuw Artikel' : 'Artikel Bewerken'}
        </h1>
      </div>

      <div className="bg-white rounded-xl shadow-lg border border-rose-100 p-8">
        <form onSubmit={handleSubmit} className="space-y-6">
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-bold text-gray-700 mb-2">Titel</label>
              <input
                name="title"
                required
                value={formData.title}
                onChange={handleChange}
                className="w-full p-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-rose-500 outline-none"
              />
            </div>
            <div>
              <label className="block text-sm font-bold text-gray-700 mb-2">Categorie</label>
              <select
                name="category"
                value={formData.category}
                onChange={handleChange}
                className="w-full p-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-rose-500 outline-none bg-white"
              >
                <option value="">Kies een categorie...</option>
                <option value="Liefdesverhalen">Liefdesverhalen</option>
                <option value="Wetenschap">Wetenschap</option>
                <option value="Reizen">Reizen</option>
                <option value="Hartverwarmend">Hartverwarmend</option>
                <option value="Lifestyle">Lifestyle</option>
                <option value="Cultuur">Cultuur</option>
                <option value="Trending">Trending</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-bold text-gray-700 mb-2">Auteur</label>
              <input
                name="author"
                required
                value={formData.author}
                onChange={handleChange}
                className="w-full p-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-rose-500 outline-none"
              />
            </div>
            <div>
               <label className="block text-sm font-bold text-gray-700 mb-2">Datum</label>
               <input
                name="date"
                value={formData.date}
                onChange={handleChange}
                className="w-full p-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-rose-500 outline-none"
              />
            </div>
          </div>

          <div>
             <label className="block text-sm font-bold text-gray-700 mb-2">Afbeelding URL</label>
             <div className="flex gap-4 items-start">
               <div className="flex-grow">
                 <input
                  name="imageUrl"
                  value={formData.imageUrl}
                  onChange={handleChange}
                  placeholder="https://..."
                  className="w-full p-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-rose-500 outline-none"
                />
                <p className="text-xs text-gray-500 mt-1">Plak een link naar een afbeelding (bijv. van Unsplash of Picsum)</p>
               </div>
               {formData.imageUrl && (
                 <div className="w-24 h-24 rounded-lg overflow-hidden border border-gray-200 flex-shrink-0 bg-gray-50 flex items-center justify-center">
                    <img src={formData.imageUrl} alt="Preview" className="w-full h-full object-cover" onError={(e) => (e.currentTarget.style.display = 'none')} />
                 </div>
               )}
             </div>
          </div>

          {/* Related Articles Selection */}
          <div className="bg-rose-50 p-6 rounded-xl border border-rose-100">
            <label className="block text-sm font-bold text-gray-700 mb-2">
              Gerelateerde Artikelen (Kies max. 3)
            </label>
            
            <div className="flex gap-4 mb-4">
              <select 
                className="flex-grow p-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-rose-500 outline-none bg-white"
                onChange={(e) => {
                  addRelatedArticle(e.target.value);
                  e.target.value = "";
                }}
                disabled={(formData.relatedArticleIds?.length || 0) >= 3}
              >
                <option value="">Selecteer een artikel om toe te voegen...</option>
                {allAvailableArticles
                  .filter(a => !(formData.relatedArticleIds || []).includes(a.id))
                  .map(a => (
                    <option key={a.id} value={a.id}>
                      {a.title}
                    </option>
                  ))
                }
              </select>
            </div>

            <div className="space-y-2">
              {(formData.relatedArticleIds || []).map(relatedId => {
                const article = allAvailableArticles.find(a => a.id === relatedId);
                if (!article) return null;
                return (
                  <div key={relatedId} className="flex items-center justify-between bg-white p-3 rounded-lg border border-gray-200 shadow-sm">
                    <div className="flex items-center gap-3">
                      <img src={article.imageUrl} alt="" className="w-10 h-10 rounded object-cover" />
                      <span className="text-sm font-medium text-gray-700 line-clamp-1">{article.title}</span>
                    </div>
                    <button
                      type="button"
                      onClick={() => removeRelatedArticle(relatedId)}
                      className="text-gray-400 hover:text-red-500"
                    >
                      <X size={18} />
                    </button>
                  </div>
                );
              })}
              {(formData.relatedArticleIds?.length || 0) === 0 && (
                <p className="text-sm text-gray-500 italic">Nog geen gerelateerde artikelen geselecteerd.</p>
              )}
            </div>
          </div>

          <div>
            <label className="block text-sm font-bold text-gray-700 mb-2">Korte samenvatting (Excerpt)</label>
            <textarea
              name="excerpt"
              required
              rows={3}
              value={formData.excerpt}
              onChange={handleChange}
              className="w-full p-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-rose-500 outline-none"
            />
          </div>

          <div>
            <label className="block text-sm font-bold text-gray-700 mb-2">Volledige Inhoud</label>
            <textarea
              name="content"
              required
              rows={10}
              value={formData.content}
              onChange={handleChange}
              className="w-full p-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-rose-500 outline-none font-serif"
            />
          </div>

          <div className="pt-4 border-t border-gray-100 flex justify-end">
            <button
              type="submit"
              className="bg-rose-600 text-white px-8 py-3 rounded-full font-bold flex items-center gap-2 hover:bg-rose-700 transition-colors shadow-lg hover:shadow-xl"
            >
              <Save size={20} />
              Opslaan & Publiceren
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};