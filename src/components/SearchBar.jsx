import { useState } from "react";

function SearchBar({ onSearch, loading }) {
  const [city, setCity] = useState("");

  const [showSuggestions, setShowSuggestions] = useState(false);

  const popularCities = [
    "Beirut", "London", "New York", "Tokyo", "Paris",
    "Dubai", "Cairo", "Sydney", "Toronto", "Berlin"
  ];

  
  const handleSubmit = (e) => {
    e.preventDefault();
    const trimmed = city.trim(); 
    if (trimmed) {
      onSearch(trimmed);         
      setShowSuggestions(false); 
    }
  };

  
  const handleSuggestionClick = (suggestion) => {
    setCity(suggestion);
    onSearch(suggestion);
    setShowSuggestions(false);
  };

  
  const handleKeyDown = (e) => {
    if (e.key === "Enter") handleSubmit(e);
  };

  return (
    <div className="search-wrapper">
      <div className="search-bar">
       
        <svg className="search-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor">
          <circle cx="11" cy="11" r="8" strokeWidth="2" />
          <path d="m21 21-4.35-4.35" strokeWidth="2" strokeLinecap="round" />
        </svg>

       
        <input
          type="text"
          className="search-input"
          placeholder="Search city or country..."
          value={city}
          onChange={(e) => setCity(e.target.value)} 
          onFocus={() => setShowSuggestions(true)}  
          onBlur={() => setTimeout(() => setShowSuggestions(false), 150)} 
          onKeyDown={handleKeyDown}
          disabled={loading} 
          autoComplete="off"
        />

        
        {city && (
          <button
            className="clear-btn"
            onClick={() => setCity("")} 
            type="button"
            aria-label="Clear search"
          >
            ✕
          </button>
        )}

       
        <button
          className="search-btn"
          onClick={handleSubmit}
          disabled={loading}
          type="button"
        >
          {loading ? "..." : "Search"}
        </button>
      </div>

      
      {showSuggestions && (
        <div className="suggestions">
          <span className="suggestions-label">Popular cities</span>
          <div className="suggestions-list">
            {popularCities.map((c) => (
              <button
                key={c}
                className="suggestion-pill"
                onClick={() => handleSuggestionClick(c)}
                type="button"
              >
                {c}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

export default SearchBar;
