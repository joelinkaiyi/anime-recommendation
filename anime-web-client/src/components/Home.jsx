import React, { useEffect, useState } from 'react';
import FilterBar from './FilterBar';
import AnimeCard from './AnimeCard';
import { getTopAnimes, searchAnimes } from '../api';
import '../App.css';
import './Pagination.css';
import { useSearchParams } from 'react-router-dom';

function Home() {
  const [animes, setAnimes] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  
  // Pagination State
  const [page, setPage] = useState(1);
  const [hasNextPage, setHasNextPage] = useState(false);
  
  // Keep track of current search params to preserve them when paging
  const [currentQuery, setCurrentQuery] = useState('');
  const [currentGenre, setCurrentGenre] = useState('');
  const [currentOrderBy, setCurrentOrderBy] = useState('');
  const [currentSort, setCurrentSort] = useState('');
  
  const [isSearchMode, setIsSearchMode] = useState(false);

  useEffect(() => {
    fetchTopAnimes();
  }, []);

  const fetchTopAnimes = async () => {
    setLoading(true);
    setIsSearchMode(false);
    try {
      const data = await getTopAnimes();
      setAnimes(data);
      setHasNextPage(false); 
    } catch (err) {
      setError('Failed to fetch animes');
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = async (query, genre, orderBy, sort) => {
    setPage(1);
    setCurrentQuery(query);
    setCurrentGenre(genre);
    setCurrentOrderBy(orderBy);
    setCurrentSort(sort);
    
    if (!query && !genre && !orderBy && !sort) {
        await fetchTopAnimes();
        return;
    }

    setIsSearchMode(true);
    await performSearch(query, genre, 1, orderBy, sort);
  };

  const performSearch = async (query, genre, pageNum, orderBy, sort) => {
    setLoading(true);
    try {
        const data = await searchAnimes(query, genre, pageNum, orderBy, sort);
        setAnimes(data.items);
        setHasNextPage(data.hasNextPage);
        setPage(data.currentPage);
    } catch (err) {
        setError('Failed to search');
    } finally {
        setLoading(false);
    }
  };

  const handleNextPage = async () => {
      if (hasNextPage) {
          const nextPage = page + 1;
          await performSearch(currentQuery, currentGenre, nextPage, currentOrderBy, currentSort);
          window.scrollTo(0, 0);
      }
  };
  
  const handlePrevPage = async () => {
      if (page > 1) {
          const prevPage = page - 1;
          await performSearch(currentQuery, currentGenre, prevPage, currentOrderBy, currentSort);
          window.scrollTo(0, 0);
      }
  };

  return (
    <div className="app-container">
      <header className="app-header">
        <h1>Anime Recommendations</h1>
      </header>
      
      <main className="app-main">
        <FilterBar onSearch={handleSearch} />
        
        {loading && <div className="loading">Loading...</div>}
        {error && <div className="error">{error}</div>}
        
        {!loading && !error && (
            <>
                <div className="anime-grid">
                    {animes.map(anime => (
                        <AnimeCard key={anime.malId} anime={anime} />
                    ))}
                </div>
                
                {isSearchMode && (
                    <div className="pagination">
                        <button onClick={handlePrevPage} disabled={page === 1}>Previous</button>
                        <span>Page {page}</span>
                        <button onClick={handleNextPage} disabled={!hasNextPage}>Next</button>
                    </div>
                )}
            </>
        )}
      </main>
    </div>
  );
}

export default Home;
