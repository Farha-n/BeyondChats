import React from 'react';
import '../styles/ArticleDetail.css';

function ArticleDetail({ article, onClose, isEnhanced }) {
  const updatedDate = new Date(article.updated_at || article.created_at).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric'
  });

  const parseReferences = (referenceText) => {
    if (!referenceText) return [];
    const lines = referenceText.split('\n').filter(line => line.trim());
    return lines.map(line => {
      const match = line.match(/\[([^\]]+)\]\(([^)]+)\)/);
      if (match) {
        return { title: match[1], url: match[2] };
      }
      return null;
    }).filter(Boolean);
  };

  const references = parseReferences(article.references);

  return (
    <div className="article-detail-overlay">
      <div className="article-detail">
        <button className="close-button" onClick={onClose}>✕</button>

        <div className="detail-header">
          {isEnhanced && <span className="badge-enhanced">✨ AI Enhanced</span>}
          <h1 className="detail-title">{article.title}</h1>
          <div className="detail-meta">
            <span className="meta-author">By {article.author || 'BeyondChats'}</span>
            <span className="meta-date">{updatedDate}</span>
          </div>
        </div>

        <div className="detail-content">
          <p className="article-description">{article.description}</p>
          <div className="article-body">
            {article.content.split('\n').map((paragraph, index) => (
              paragraph.trim() && (
                <p key={index}>{paragraph}</p>
              )
            ))}
          </div>
        </div>

        {references.length > 0 && (
          <div className="references-section">
            <h3>📚 References</h3>
            <ul className="references-list">
              {references.map((ref, index) => (
                <li key={index}>
                  <a href={ref.url} target="_blank" rel="noopener noreferrer">
                    {ref.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </div>
  );
}

export default ArticleDetail;
