import React, { useState } from 'react';
import './FilterBar.css';

const FilterBar = ({ onSearch }) => {
  const [query, setQuery] = useState('');
  const [genre, setGenre] = useState('');

  const genres = [
    { id: 1, name: 'Action' },
    { id: 2, name: 'Adventure' },
    { id: 4, name: 'Comedy' },
    { id: 8, name: 'Drama' },
    { id: 10, name: 'Fantasy' },
    { id: 14, name: 'Horror' },
    { id: 22, name: 'Romance' },
    { id: 24, name: 'Sci-Fi' },
    { id: 36, name: 'Slice of Life' },
    { id: 37, name: 'Supernatural' }
  ];

  const [sortOption, setSortOption] = useState('');

  const sortOptions = [
    { value: '', label: 'Default Sort' },
    { value: 'title_asc', label: 'A-Z' },
    { value: 'title_desc', label: 'Z-A' },
    { value: 'start_date_desc', label: 'Newest to Oldest' },
    { value: 'start_date_asc', label: 'Oldest to Newest' },
    { value: 'score_desc', label: 'Score: High to Low' },
  ];

  const handleSearch = () => {
    // Parse sortOption value (e.g., "title_asc" -> orderBy="title", sort="asc")
    let orderBy = '';
    let sort = '';
    
    if (sortOption) {
        const parts = sortOption.lastIndexOf('_');
        if (parts !== -1) {
             orderBy = sortOption.substring(0, parts);
             sort = sortOption.substring(parts + 1);
        }
    }

    onSearch(query, genre, orderBy, sort);
  };

  return (
    <div className="filter-bar">
      <input 
        type="text" 
        placeholder="Search anime..." 
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        className="search-input"
      />
      
      <select 
        value={genre} 
        onChange={(e) => setGenre(e.target.value)}
        className="genre-select"
      >
        <option value="">All Genres</option>
        {genres.map(g => (
            <option key={g.id} value={g.id}>{g.name}</option>
        ))}
      </select>

      <select
          value={sortOption}
          onChange={(e) => setSortOption(e.target.value)}
          className="genre-select" // reusing same style
      >
          {sortOptions.map(opt => (
              <option key={opt.value} value={opt.value}>{opt.label}</option>
          ))}
      </select>

      <button onClick={handleSearch} className="search-button">
        Find Anime
      </button>
    </div>
  );
};

export default FilterBar;
