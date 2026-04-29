import { useEffect, useState, useRef } from "react";
import { fuzzySearch, getAutocompleteSuggestions } from "../api/aiClient";
import "../styles/aiSearch.css";

function AISearchBar({ onSearch }) {
  const [query, setQuery] = useState("");
  const [suggestions, setSuggestions] = useState([]);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [loading, setLoading] = useState(false);
  const [highlightedIndex, setHighlightedIndex] = useState(-1);
  const suggestionsRef = useRef(null);

  useEffect(() => {
    const delayDebounceFn = setTimeout(async () => {
      if (query.trim().length > 1) {
        setLoading(true);
        try {
          const results = await getAutocompleteSuggestions(query, 8);
          setSuggestions(results);
          setShowSuggestions(true);
          setHighlightedIndex(-1);
        } catch (error) {
          console.error("Error fetching suggestions:", error);
        } finally {
          setLoading(false);
        }
      } else {
        setSuggestions([]);
        setShowSuggestions(false);
      }
    }, 300);

    return () => clearTimeout(delayDebounceFn);
  }, [query]);

  const handleSearch = async (searchQuery = query) => {
    if (searchQuery.trim()) {
      setLoading(true);
      try {
        const results = await fuzzySearch(searchQuery, 10);
        onSearch(results);
        setShowSuggestions(false);
        setQuery("");
        setSuggestions([]);
      } catch (error) {
        console.error("Error searching:", error);
      } finally {
        setLoading(false);
      }
    }
  };

  const handleSuggestionClick = (suggestion) => {
    setQuery(suggestion.suggestion);
    handleSearch(suggestion.suggestion);
  };

  const handleKeyDown = (e) => {
    if (!showSuggestions || suggestions.length === 0) return;

    switch (e.key) {
      case "ArrowDown":
        e.preventDefault();
        setHighlightedIndex((prev) =>
          prev < suggestions.length - 1 ? prev + 1 : prev
        );
        break;
      case "ArrowUp":
        e.preventDefault();
        setHighlightedIndex((prev) => (prev > 0 ? prev - 1 : -1));
        break;
      case "Enter":
        e.preventDefault();
        if (highlightedIndex >= 0) {
          handleSuggestionClick(suggestions[highlightedIndex]);
        } else {
          handleSearch();
        }
        break;
      case "Escape":
        setShowSuggestions(false);
        break;
      default:
        break;
    }
  };

  return (
    <div className="ai-search-container">
      <div className="ai-search-box">
        <input
          type="text"
          value={query}
          placeholder="🤖 Search with AI (typo-tolerant)..."
          onChange={(e) => setQuery(e.target.value)}
          onKeyDown={handleKeyDown}
          onFocus={() => query && setShowSuggestions(true)}
          className="ai-search-input"
        />
        <button
          onClick={() => handleSearch()}
          disabled={loading}
          className="ai-search-button"
        >
          {loading ? "🔍..." : "🔍"}
        </button>
      </div>

      {showSuggestions && suggestions.length > 0 && (
        <div className="ai-suggestions-dropdown" ref={suggestionsRef}>
          {suggestions.map((suggestion, index) => (
            <div
              key={index}
              className={`ai-suggestion-item ${
                index === highlightedIndex ? "highlighted" : ""
              }`}
              onClick={() => handleSuggestionClick(suggestion)}
            >
              <span className="suggestion-type-badge">
                {suggestion.type === "product" ? "📦" : "🏷️"}
              </span>
              <span className="suggestion-text">{suggestion.suggestion}</span>
              <span className="suggestion-score">
                {Math.round(suggestion.relevanceScore)}%
              </span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default AISearchBar;
