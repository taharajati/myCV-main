import React, { useEffect, useRef } from 'react';
import PropTypes from 'prop-types';
import { FaArrowLeft, FaClock, FaCalendar, FaUser, FaTimes } from 'react-icons/fa';
import './BlogDetail.css';

const BlogDetail = ({ article, onClose }) => {
  const containerRef = useRef(null);

  useEffect(() => {
    const handleEscape = (e) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    const handleMouseDown = (e) => {
      // Close when clicking outside the dialog container
      if (containerRef.current && !containerRef.current.contains(e.target)) {
        onClose();
      }
    };
    
    document.addEventListener('keydown', handleEscape);
    document.addEventListener('mousedown', handleMouseDown);
    document.body.style.overflow = 'hidden';
    
    return () => {
      document.removeEventListener('keydown', handleEscape);
      document.removeEventListener('mousedown', handleMouseDown);
      document.body.style.overflow = 'unset';
    };
  }, [onClose]);

  if (!article) return null;

  return (
    <div 
      className="blog-detail-overlay" 
      role="dialog"
      aria-modal="true"
      aria-labelledby="blog-detail-title"
      tabIndex={-1}
    >
      <div 
        className="blog-detail-container" 
        role="document"
        ref={containerRef}
      >
        <button className="blog-detail-close" onClick={onClose}>
          <FaTimes />
        </button>
        
        <div className="blog-detail-header">
          <img src={article.image} alt={article.title} className="blog-detail-image" />
          <div className="blog-detail-category">{article.category}</div>
        </div>

        <div className="blog-detail-content">
          <h1 id="blog-detail-title" className="blog-detail-title">{article.title}</h1>
          
          <div className="blog-detail-meta">
            <span className="blog-detail-author">
              <FaUser /> {article.author}
            </span>
            <span className="blog-detail-date">
              <FaCalendar /> {article.date}
            </span>
            <span className="blog-detail-read-time">
              <FaClock /> {article.readTime}
            </span>
          </div>

          <div className="blog-detail-tags">
            {article.tags.map((tag, index) => (
              <span key={index} className="blog-detail-tag">
                #{tag}
              </span>
            ))}
          </div>

          <div 
            className="blog-detail-body"
            dangerouslySetInnerHTML={{ __html: article.content }}
          />

          <button className="blog-detail-back" onClick={onClose}>
            <FaArrowLeft /> Back to Blog
          </button>
        </div>
      </div>
    </div>
  );
};

BlogDetail.propTypes = {
  article: PropTypes.shape({
    image: PropTypes.string.isRequired,
    title: PropTypes.string.isRequired,
    category: PropTypes.string.isRequired,
    author: PropTypes.string.isRequired,
    date: PropTypes.string.isRequired,
    readTime: PropTypes.string.isRequired,
    tags: PropTypes.arrayOf(PropTypes.string).isRequired,
    content: PropTypes.string.isRequired,
  }),
  onClose: PropTypes.func.isRequired,
};

export default BlogDetail;
