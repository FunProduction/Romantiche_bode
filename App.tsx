import React from 'react';
import { Header } from './components/Header';
import { Home } from './components/Home';
import { ArticleDetail } from './components/ArticleDetail';
import { CategoryPage } from './components/CategoryPage';
import { Footer } from './components/Footer';
import { AdminLogin } from './components/AdminLogin';
import { AdminDashboard } from './components/AdminDashboard';
import { ArticleEditor } from './components/ArticleEditor';
import { AuthProvider, useAuth } from './context/AuthContext';
import { ArticleProvider } from './context/ArticleContext';
import { HashRouter, Routes, Route, useNavigate, useLocation } from './Router';

// Protected Route Component
const ProtectedRoute: React.FC<{ element: React.ReactNode }> = ({ element }) => {
  const { isAuthenticated } = useAuth();
  const navigate = useNavigate();

  React.useEffect(() => {
    if (!isAuthenticated) {
      navigate('/admin');
    }
  }, [isAuthenticated]);

  return isAuthenticated ? <>{element}</> : null;
};

// ScrollToTop component to ensure page starts at top on navigation
const ScrollToTop = () => {
  const { pathname } = useLocation();
  
  React.useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
}

const AppContent: React.FC = () => {
  return (
    <div className="min-h-screen flex flex-col font-sans selection:bg-rose-200">
      <Header />
      <main className="flex-grow container mx-auto px-4 py-8 space-y-12 max-w-6xl">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/artikel/:id" element={<ArticleDetail />} />
          <Route path="/categorie/:category" element={<CategoryPage />} />
          
          {/* Admin Routes */}
          <Route path="/admin" element={<AdminLogin />} />
          <Route path="/admin/dashboard" element={<ProtectedRoute element={<AdminDashboard />} />} />
          <Route path="/admin/new" element={<ProtectedRoute element={<ArticleEditor />} />} />
          <Route path="/admin/edit/:id" element={<ProtectedRoute element={<ArticleEditor />} />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}

const App: React.FC = () => {
  return (
    <HashRouter>
       <AuthProvider>
         <ArticleProvider>
            <ScrollToTop />
            <AppContent />
         </ArticleProvider>
       </AuthProvider>
    </HashRouter>
  );
};

export default App;