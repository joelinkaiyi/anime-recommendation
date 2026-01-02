import React from 'react';
import { Link } from 'react-router-dom';

const AnimeCard = ({ anime }) => {
  return (
    <Link to={`/anime/${anime.malId}`} className="anime-card">
      <div className="anime-image-container">
        {/* 圖片區域 */}
        <img 
          src={anime.imageUrl} 
          alt={anime.title} 
          className="anime-image" 
          loading="lazy"
        />
        
        {/* 左上角愛心 */}
        <div className="card-overlay-top">
          <button 
            className="heart-button"
            onClick={(e) => {
              e.preventDefault(); // 防止觸發 Link 跳轉
              console.log('Added to favorites');
            }}
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
            </svg>
          </button>
        </div>
        
        {/* 左下角評分 */}
        <div className="card-overlay-bottom">
          <span className="overlay-score">★ {anime.score || 'N/A'}</span>
        </div>
      </div>
      
      {/* 文字資訊區 */}
      <div className="anime-info">
        <h3 className="anime-title" title={anime.title}>
          {anime.title}
        </h3>
        
        <div className="anime-footer">
          <span>Year: {anime.startDate || 'N/A'}</span>
          <span className="anime-type-badge">{anime.type || 'TV'}</span>
        </div>
      </div>
    </Link>
  );
};

export default AnimeCard;