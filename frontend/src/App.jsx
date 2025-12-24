import React, { useEffect, useState } from 'react';
import axios from 'axios';
import './styles/App.css';
import ArticleList from './components/ArticleList';
import ArticleDetail from './components/ArticleDetail';

const API_BASE_URL = 'http://localhost:8000/api';

function App() {
  const [articles, setArticles] = useState([]);
  const [updatedArticles, setUpdatedArticles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('original');
  const [selectedArticle, setSelectedArticle] = useState(null);
  const [error, setError] = useState(null);
  const [originalCount, setOriginalCount] = useState(0);
  const [enhancedCount, setEnhancedCount] = useState(0);

  useEffect(() => {
    // Fetch counts for both types on initial load
    fetchCounts();
  }, []);

  useEffect(() => {
    // Fetch articles when tab changes
    fetchArticles();
  }, [activeTab]);

  const fetchCounts = async () => {
    try {
      // Fetch original articles count
      const originalResponse = await axios.get(`${API_BASE_URL}/articles`, {
        params: { type: 'original', page: 1, limit: 100 }
      });
      setOriginalCount(originalResponse.data.data?.length || 0);
      
      // Fetch enhanced articles count
      const enhancedResponse = await axios.get(`${API_BASE_URL}/articles`, {
        params: { type: 'updated', page: 1, limit: 100 }
      });
      setEnhancedCount(enhancedResponse.data.data?.length || 0);
    } catch (error) {
      console.error('Error fetching counts:', error);
    }
  };

  const fetchArticles = async () => {
    setLoading(true);
    setError(null);
    try {
      const type = activeTab === 'updated' ? 'updated' : 'original';
      const response = await axios.get(`${API_BASE_URL}/articles`, {
        params: { type, page: 1, limit: 100 }
      });
      
      console.log('API Response:', response.data);
      
      if (activeTab === 'updated') {
        setUpdatedArticles(response.data.data || []);
      } else {
        setArticles(response.data.data || []);
      }
    } catch (error) {
      console.error('Error fetching articles:', error);
      setError(error.message);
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
        <div className="dashboard-hero">
          <div className="hero-text">
            <div className="eyebrow">Data → AI → Content</div>
            <h2>AI-Enhanced Articles Dashboard</h2>
            <p>
              Engineering-first view of the scraping → Google sources → LLM update → publish pipeline.
              Track original blogs, AI versions, and their live status in one place.
            </p>

            <div className="hero-metrics">
              <div className="metric-card">
                <div className="metric-label">Original Articles</div>
                <div className="metric-value">{originalCount}</div>
              </div>
              <div className="metric-card">
                <div className="metric-label">AI Updated</div>
                <div className="metric-value">{enhancedCount}</div>
              </div>
              <div className="metric-card">
                <div className="metric-label">Pipeline Health</div>
                <div className="metric-value" style={{ color: '#10b981' }}>Live</div>
              </div>
            </div>
          </div>

          <div className="hero-visual">
            <div className="pipeline-card">
              <div className="pipeline-pill">AI Content Workflow</div>
              <div className="pipeline-steps">
                <div className="pipeline-step">
                  <span className="step-dot" /> Scrape original blog
                </div>
                <div className="pipeline-step">
                  <span className="step-dot" /> Google sources discovery
                </div>
                <div className="pipeline-step">
                  <span className="step-dot" /> LLM enhancement + formatting
                </div>
                <div className="pipeline-step">
                  <span className="step-dot" /> Publish updated article
                </div>
              </div>
            </div>
          </div>
        </div>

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

        {error && (
          <div style={{ padding: '2rem', textAlign: 'center', color: 'red' }}>
            Error: {error}
          </div>
        )}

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
        <p>&copy; 2025 BeyondChats. All rights reserved.</p>
      </footer>
    </div>
  );
}

export default App;
