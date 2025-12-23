import React from 'react';
import '../styles/App.css';
import ArticleCard from './ArticleCard';

function ArticleList({ articles, loading, onSelectArticle, isEnhanced }) {
  if (loading) {
    return (
      <div className="loading">
        <div className="spinner"></div>
        <p>Loading articles...</p>
      </div>
    );
  }

  if (!articles || articles.length === 0) {
    return (
      <div className="empty-state">
        <p>No {isEnhanced ? 'enhanced' : 'original'} articles available yet.</p>
      </div>
    );
  }

  return (
    <div className="article-grid">
      {articles.map(article => (
        <ArticleCard
          key={article.id}
          article={article}
          onClick={() => onSelectArticle(article)}
          isEnhanced={isEnhanced}
        />
      ))}
    </div>
  );
}

export default ArticleList;
