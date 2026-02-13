
import React, { useState, useEffect } from 'react';
import { HashRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Navbar from './components/Navbar';
import PresentationPage from './pages/PresentationPage';
import CalendarPage from './pages/CalendarPage';
import VideosPage from './pages/VideosPage';
import AdminPage from './pages/AdminPage';
import LoginPage from './pages/LoginPage';
import { SiteContent } from './types';
import { DEFAULT_CONTENT } from './constants';

const App: React.FC = () => {
  const [content, setContent] = useState<SiteContent>(DEFAULT_CONTENT);
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(() => {
    return localStorage.getItem('isAdminAuth') === 'true';
  });

  useEffect(() => {
    const savedContent = localStorage.getItem('siteContent');
    if (savedContent) {
      try {
        const parsed = JSON.parse(savedContent);
        setContent({ ...DEFAULT_CONTENT, ...parsed });
      } catch (e) {
        console.error("Failed to parse saved content", e);
      }
    }
  }, []);

  const handleUpdateContent = (newContent: SiteContent) => {
    setContent(newContent);
    localStorage.setItem('siteContent', JSON.stringify(newContent));
  };

  const handleLogin = (status: boolean) => {
    setIsAuthenticated(status);
    if (status) {
      localStorage.setItem('isAdminAuth', 'true');
    } else {
      localStorage.removeItem('isAdminAuth');
    }
  };

  return (
    <Router>
      <div className="min-h-screen flex flex-col">
        <Navbar content={content} isAuthenticated={isAuthenticated} onLogout={() => handleLogin(false)} />
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<PresentationPage content={content} />} />
            <Route path="/calendar" element={<CalendarPage />} />
            <Route 
              path="/videos" 
              element={content.showVideosPage ? <VideosPage content={content} /> : <Navigate to="/" />} 
            />
            <Route 
              path="/login" 
              element={isAuthenticated ? <Navigate to="/admin" /> : <LoginPage onLogin={handleLogin} />} 
            />
            <Route 
              path="/admin" 
              element={isAuthenticated ? <AdminPage content={content} onUpdate={handleUpdateContent} /> : <Navigate to="/login" />} 
            />
            <Route path="*" element={<Navigate to="/" />} />
          </Routes>
        </main>
        <footer className="bg-white border-t py-6 text-center text-gray-500 text-sm">
          &copy; {new Date().getFullYear()} {content.siteName}. Toate drepturile rezervate.
        </footer>
      </div>
    </Router>
  );
};

export default App;
