import React from 'react';
import '../styles/ArticleCard.css';

function ArticleCard({ article, onClick, isEnhanced }) {
  const createdDate = new Date(article.created_at).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric'
  });

  return (
    <div className={`article-card ${isEnhanced ? 'enhanced' : ''}`} onClick={onClick}>
      {isEnhanced && <div className="enhanced-badge">✨ Enhanced</div>}
      
      <div className="article-header">
        <h3 className="article-title">{article.title}</h3>
        <span className="article-date">{createdDate}</span>
      </div>

      <p className="article-description">
        {article.description || article.content.substring(0, 120) + '...'}
      </p>

      {article.link && (
        <div className="article-link">
          <a href={article.link} target="_blank" rel="noopener noreferrer" onClick={(e) => e.stopPropagation()}>
            🔗 View Original Blog
          </a>
        </div>
      )}

      {article.author && (
        <div className="article-meta">
          <span className="author">By {article.author}</span>
        </div>
      )}

      <div className="article-footer">
        <button className="read-more">Read Full Article →</button>
      </div>
    </div>
  );
}

export default ArticleCard;
