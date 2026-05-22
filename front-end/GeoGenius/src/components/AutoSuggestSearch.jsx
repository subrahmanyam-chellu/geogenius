import React, { useState, useEffect, useRef } from "react";

const fetchSuggestions = async (query) => {
  if (!query) return [];
  try {
    const response = await fetch(`/api/search?q=${encodeURIComponent(query)}`);
    if (!response.ok) throw new Error("Network error");
    const data = await response.json();
    return data.suggestions || []; // Expect backend to return { suggestions: [...] }
  } catch (err) {
    console.error(err);
    return [];
  }
};

const AutoSuggestSearch = () => {
  const [query, setQuery] = useState("");
  const [suggestions, setSuggestions] = useState([]);
  const [activeIndex, setActiveIndex] = useState(-1);
  const [loading, setLoading] = useState(false);
  const inputRef = useRef(null);

  useEffect(() => {
    const handler = setTimeout(async () => {
      if (query.trim()) {
        setLoading(true);
        const results = await fetchSuggestions(query);
        setSuggestions(results);
        setLoading(false);
      } else {
        setSuggestions(["hello", "holla", "how are you"]); // nothing shown until backend responds
      }
    }, 300);
    return () => clearTimeout(handler);
  }, [query]);

  const handleKeyDown = (e) => {
    if (e.key === "ArrowDown") {
      setActiveIndex((prev) =>
        prev < suggestions.length - 1 ? prev + 1 : prev
      );
    } else if (e.key === "ArrowUp") {
      setActiveIndex((prev) => (prev > 0 ? prev - 1 : prev));
    } else if (e.key === "Enter") {
      if (activeIndex >= 0) {
        setQuery(suggestions[activeIndex]);
        setSuggestions([]);
      }
    } else if (e.key === "Escape") {
      setSuggestions([]);
    }
  };

  const handleClick = (suggestion) => {
    setQuery(suggestion);
    setSuggestions([]);
  };

  return (
    <div style={{ width: "400px", margin: "50px auto", position: "relative" }}>
      <input
        type="text"
        ref={inputRef}
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        onKeyDown={handleKeyDown}
        placeholder="Search..."
        style={{
          width: "100%",
          padding: "10px",
          fontSize: "16px",
          borderRadius: "4px",
          border: "1px solid #1b1a7b",
          borderRadius: "35px",
        }}
      />
      {loading && (
        <div
          style={{
            position: "absolute",
            top: "40px",
            left: "10px",
            fontSize: "14px",
            color: "#666",
          }}
        >
          Loading...
        </div>
      )}
      {suggestions.length > 0 && (
        <ul
          style={{
            listStyle: "none",
            margin: 0,
            padding: 0,
            position: "absolute",
            top: "40px",
            width: "100%",
            border: "1px solid #ccc",
            borderRadius: "4px",
            background: "#fff",
            zIndex: 10,
            justifyContent: "center",
          }}
        >
          {suggestions.map((s, index) => (
            <li
              key={index}
              onClick={() => handleClick(s)}
              style={{
                padding: "10px",
                cursor: "pointer",
                background: index === activeIndex ? "#f0f0f0" : "#fff",
              }}
            >
              {s}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default AutoSuggestSearch;
