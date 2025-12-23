import React, { useEffect, useState } from 'react';
import axios from 'axios';
import './App.css';
import ArticleList from './components/ArticleList';
import ArticleDetail from './components/ArticleDetail';

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:8000/api';

function App() {
  const [articles, setArticles] = useState([]);
  const [updatedArticles, setUpdatedArticles] = useState([]);
  const [loading, setLoading] = useState(false);
  const [activeTab, setActiveTab] = useState('original');
  const [selectedArticle, setSelectedArticle] = useState(null);

  useEffect(() => {
    fetchArticles();
  }, [activeTab]);

  const fetchArticles = async () => {
    setLoading(true);
    try {
      const type = activeTab === 'updated' ? 'updated' : 'original';
      const response = await axios.get(`${API_BASE_URL}/articles`, {
        params: { type, page: 1, limit: 10 }
      });
      
      if (activeTab === 'updated') {
        setUpdatedArticles(response.data.data);
      } else {
        setArticles(response.data.data);
      }
    } catch (error) {
      console.error('Error fetching articles:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleArticleSelect = (article) => {
    setSelectedArticle(article);
  };

  const handleCloseDetail = () => {
    setSelectedArticle(null);
  };

  const displayArticles = activeTab === 'updated' ? updatedArticles : articles;

  return (
    <div className="app">
      <header className="header">
        <div className="header-content">
          <h1>📰 BeyondChats Article Repository</h1>
          <p className="subtitle">Original & AI-Enhanced Articles</p>
        </div>
      </header>

      <main className="main-content">
        <div className="tabs">
          <button
            className={`tab-button ${activeTab === 'original' ? 'active' : ''}`}
            onClick={() => {
              setActiveTab('original');
              setSelectedArticle(null);
            }}
          >
            Original Articles
          </button>
          <button
            className={`tab-button ${activeTab === 'updated' ? 'active' : ''}`}
            onClick={() => {
              setActiveTab('updated');
              setSelectedArticle(null);
            }}
          >
            Enhanced Articles
          </button>
        </div>

        {selectedArticle ? (
          <ArticleDetail 
            article={selectedArticle} 
            onClose={handleCloseDetail}
            isEnhanced={activeTab === 'updated'}
          />
        ) : (
          <ArticleList 
            articles={displayArticles}
            loading={loading}
            onSelectArticle={handleArticleSelect}
            isEnhanced={activeTab === 'updated'}
          />
        )}
      </main>

      <footer className="footer">
        <p>&copy; 2024 BeyondChats. All rights reserved.</p>
      </footer>
    </div>
  );
}

export default App;
