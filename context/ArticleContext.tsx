import React, { createContext, useContext, useState, useEffect } from 'react';
import { Article } from '../types';
import { INITIAL_ARTICLES, INITIAL_HERO_ARTICLE } from '../constants';

interface ArticleContextType {
  heroArticle: Article;
  articles: Article[];
  updateHeroArticle: (article: Article) => Promise<boolean>;
  addArticle: (article: Article) => Promise<boolean>;
  updateArticle: (article: Article) => Promise<boolean>;
  deleteArticle: (id: string) => Promise<boolean>;
  getArticle: (id: string) => Article | undefined;
}

const ArticleContext = createContext<ArticleContextType | undefined>(undefined);

const STORAGE_KEY_ARTICLES = 'rb_articles_v1';
const STORAGE_KEY_HERO = 'rb_hero_v1';

export const ArticleProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [heroArticle, setHeroArticle] = useState<Article>(INITIAL_HERO_ARTICLE);
  const [articles, setArticles] = useState<Article[]>(INITIAL_ARTICLES);
  const [loading, setLoading] = useState(true);

  // Fetch data from API on mount
  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch('/api/articles');
        if (response.ok) {
          const data = await response.json();
          if (data.heroArticle) setHeroArticle(data.heroArticle);
          if (data.articles) setArticles(data.articles);
        }
      } catch (error) {
        console.error("Failed to fetch articles:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  const updateHeroArticle = async (article: Article) => {
    try {
      const response = await fetch(`/api/articles/${article.id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(article),
      });
      if (response.ok) {
        setHeroArticle(article);
        return true;
      }
      return false;
    } catch (error) {
      console.error("Failed to update hero article:", error);
      return false;
    }
  };

  const addArticle = async (article: Article) => {
    try {
      const response = await fetch('/api/articles', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(article),
      });
      if (response.ok) {
        const savedArticle = await response.json();
        setArticles(prev => [savedArticle, ...prev]);
        return true;
      }
      return false;
    } catch (error) {
      console.error("Failed to add article:", error);
      return false;
    }
  };

  const updateArticle = async (updatedArticle: Article) => {
    try {
      const response = await fetch(`/api/articles/${updatedArticle.id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(updatedArticle),
      });

      if (response.ok) {
        if (updatedArticle.id === heroArticle.id) {
            setHeroArticle(updatedArticle);
        } else {
            setArticles(prev => prev.map(a => a.id === updatedArticle.id ? updatedArticle : a));
        }
        return true;
      }
      return false;
    } catch (error) {
      console.error("Failed to update article:", error);
      return false;
    }
  };

  const deleteArticle = async (id: string) => {
    try {
      const response = await fetch(`/api/articles/${id}`, {
        method: 'DELETE',
      });
      if (response.ok) {
        setArticles(prev => prev.filter(a => a.id !== id));
        return true;
      }
      return false;
    } catch (error) {
      console.error("Failed to delete article:", error);
      return false;
    }
  };

  const getArticle = (id: string) => {
    if (heroArticle.id === id) return heroArticle;
    return articles.find(a => a.id === id);
  };

  return (
    <ArticleContext.Provider value={{ 
      heroArticle, 
      articles, 
      updateHeroArticle, 
      addArticle, 
      updateArticle, 
      deleteArticle,
      getArticle 
    }}>
      {children}
    </ArticleContext.Provider>
  );
};

export const useArticles = () => {
  const context = useContext(ArticleContext);
  if (!context) {
    throw new Error('useArticles must be used within an ArticleProvider');
  }
  return context;
};