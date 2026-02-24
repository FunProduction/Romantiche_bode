import React from 'react';
import { useArticles } from '../context/ArticleContext';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from '../Router';
import { Plus, Edit, Trash2, LogOut } from 'lucide-react';

export const AdminDashboard: React.FC = () => {
  const { articles, heroArticle, deleteArticle } = useArticles();
  const { logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/admin');
  };

  const handleDelete = (id: string) => {
    if (window.confirm('Weet je zeker dat je dit artikel wilt verwijderen?')) {
        deleteArticle(id);
    }
  };
  
  return (
    <div className="space-y-8 relative">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center bg-white p-6 rounded-xl shadow-sm border border-rose-100 gap-4">
        <div>
          <h1 className="text-3xl font-serif font-bold text-gray-900">Admin Dashboard</h1>
          <p className="text-gray-500">Beheer je romantische artikelen</p>
        </div>
        <div className="flex flex-wrap gap-4">
          <button 
            onClick={handleLogout}
            className="flex items-center gap-2 text-gray-500 hover:text-rose-600 px-4 py-2"
          >
            <LogOut size={18} /> Uitloggen
          </button>
          <button 
            onClick={() => navigate('/admin/new')}
            className="bg-rose-600 text-white px-6 py-2 rounded-full font-bold flex items-center gap-2 hover:bg-rose-700 transition-colors shadow-md"
          >
            <Plus size={20} /> Nieuw Artikel
          </button>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-rose-100 overflow-hidden">
        <div className="p-6 border-b border-rose-100 bg-rose-50">
            <h2 className="text-xl font-bold text-rose-900">Hoofdartikel (Hero)</h2>
        </div>
        <div className="p-6 flex flex-col md:flex-row items-start md:items-center gap-6">
            <img src={heroArticle.imageUrl} alt="" className="w-24 h-24 rounded-lg object-cover" />
            <div className="flex-grow">
                <h3 className="font-bold text-lg text-gray-900">{heroArticle.title}</h3>
                <p className="text-sm text-gray-500">{heroArticle.date} • {heroArticle.author}</p>
            </div>
            <button 
                onClick={() => navigate(`/admin/edit/${heroArticle.id}`)}
                className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors self-end md:self-center"
                title="Bewerken"
            >
                <Edit size={20} />
            </button>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-rose-100 overflow-hidden">
        <div className="p-6 border-b border-rose-100">
            <h2 className="text-xl font-bold text-gray-900">Alle Artikelen</h2>
        </div>
        <div className="divide-y divide-gray-100">
          {articles.map((article) => (
            <div key={article.id} className="p-6 flex flex-col md:flex-row items-start md:items-center gap-6 hover:bg-gray-50 transition-colors">
              <img src={article.imageUrl} alt="" className="w-16 h-16 rounded-lg object-cover" />
              <div className="flex-grow">
                <h3 className="font-bold text-gray-900">{article.title}</h3>
                <div className="flex gap-3 text-sm text-gray-500">
                  <span className="bg-gray-100 px-2 py-0.5 rounded text-xs uppercase tracking-wide">{article.category}</span>
                  <span>{article.date}</span>
                </div>
              </div>
              <div className="flex items-center gap-2 self-end md:self-center">
                <button 
                  onClick={() => navigate(`/admin/edit/${article.id}`)}
                  className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                  title="Bewerken"
                >
                  <Edit size={20} />
                </button>
                <button 
                  onClick={() => handleDelete(article.id)}
                  className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                  title="Verwijderen"
                >
                  <Trash2 size={20} />
                </button>
              </div>
            </div>
          ))}
          {articles.length === 0 && (
              <div className="p-8 text-center text-gray-500">Geen artikelen gevonden. Maak er eentje aan!</div>
          )}
        </div>
      </div>
    </div>
  );
};