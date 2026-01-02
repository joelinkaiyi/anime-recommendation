import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { getAnimeById } from '../api';
import './AnimeDetails.css';

const AnimeDetails = () => {
    const { id } = useParams();
    const [anime, setAnime] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchAnime = async () => {
            try {
                const data = await getAnimeById(id);
                setAnime(data);
            } catch (err) {
                setError('Failed to fetch anime details');
            } finally {
                setLoading(false);
            }
        };

        fetchAnime();
    }, [id]);

    if (loading) return <div className="loading">Loading...</div>;
    if (error) return <div className="error">{error}</div>;
    if (!anime) return <div className="error">Anime not found</div>;

    return (
        <div className="anime-details-container">
            <Link to="/" className="back-link">← Back to Home</Link>
            
            <div className="details-content-wrapper">
                <img 
                    src={anime.imageUrl} 
                    alt={anime.title} 
                    className="details-image"
                />
                
                <div className="details-info">
                    <div className="details-info-header">
                        <h1 className="details-title">{anime.title}</h1>
                        <div className="details-meta-row">
                            <span className="meta-badge score">★ {anime.score || 'N/A'}</span>
                            <span className="meta-badge type">{anime.type}</span>
                            <span className="meta-badge">Ep: {anime.episodes || '?'}</span>
                        </div>
                    </div>

                    <div className="synopsis-section">
                        <h2>Synopsis</h2>
                        <p className="synopsis-text">{anime.synopsis}</p>
                    </div>
                    
                    <div className="genres-section">
                        <h3>Genres</h3>
                        <div className="genre-tags-large">
                            {anime.genres.map(g => (
                                <span key={g.malId} className="genre-tag-large">{g.name}</span>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AnimeDetails;
