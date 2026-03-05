"use client";

import { useState, useEffect, useRef, FormEvent } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface SearchBarProps {
  onSearch: (id: string) => void;
  isLoading: boolean;
}

interface SearchSuggestion {
  Title: string;
  Year: string;
  imdbID: string;
  Poster: string;
}

export default function SearchBar({ onSearch, isLoading }: SearchBarProps) {
  const [input, setInput] = useState("");
  const [error, setError] = useState("");
  const [suggestions, setSuggestions] = useState<SearchSuggestion[]>([]);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const debounceRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const isImdbId = (value: string) => /^tt\d+$/.test(value.trim());

  // Global keyboard shortcut: Cmd+K (Mac) / Ctrl+K (Windows) focuses the search input
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault();
        inputRef.current?.focus();
      }
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, []);

  const fetchSuggestions = async (query: string) => {
    if (query.length < 2 || isImdbId(query)) {
      setSuggestions([]);
      setShowSuggestions(false);
      return;
    }

    try {
      const res = await fetch(`/api/search?q=${encodeURIComponent(query)}`);
      const data = await res.json();
      setSuggestions(data.results || []);
      setShowSuggestions((data.results || []).length > 0);
    } catch {
      setSuggestions([]);
    }
  };

  // Debounce autocomplete requests by 300ms to avoid flooding the API on each keystroke
  const handleInputChange = (value: string) => {
    setInput(value);
    if (error) setError("");

    if (debounceRef.current) clearTimeout(debounceRef.current);
    debounceRef.current = setTimeout(() => fetchSuggestions(value), 300);
  };

  const handleSelectSuggestion = (suggestion: SearchSuggestion) => {
    setInput(suggestion.Title);
    setSuggestions([]);
    setShowSuggestions(false);
    onSearch(suggestion.imdbID);
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmed = input.trim();
    if (!trimmed) {
      setError("Please enter a movie name or IMDb ID");
      return;
    }
    setShowSuggestions(false);

    if (isImdbId(trimmed)) {
      onSearch(trimmed.toLowerCase());
    } else {
      fetchAndSubmitByName(trimmed);
    }
  };

  const fetchAndSubmitByName = async (name: string) => {
    try {
      const res = await fetch(`/api/search?q=${encodeURIComponent(name)}`);
      const data = await res.json();
      if (data.results && data.results.length > 0) {
        onSearch(data.results[0].imdbID);
      } else {
        setError("No movies found. Try a different search term.");
      }
    } catch {
      setError("Search failed. Please try again.");
    }
  };

  return (
    <motion.form
      onSubmit={handleSubmit}
      className="w-full max-w-xl mx-auto relative"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <div className="relative flex items-center">
        <input
          ref={inputRef}
          type="text"
          value={input}
          onChange={(e) => handleInputChange(e.target.value)}
          onFocus={() => suggestions.length > 0 && setShowSuggestions(true)}
          onBlur={() => setTimeout(() => setShowSuggestions(false), 200)}
          placeholder="Search by movie name or IMDb ID..."
          className="w-full px-6 py-4 pr-28 bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl text-white placeholder-gray-500 focus:outline-none focus:border-indigo-500/50 focus:ring-2 focus:ring-indigo-500/20 transition-all text-lg"
          disabled={isLoading}
        />
        <div className="absolute right-2 flex items-center gap-2">
          <kbd className="hidden sm:inline-flex items-center gap-0.5 px-2 py-1 text-[10px] text-gray-500 bg-white/5 border border-white/10 rounded-md">
            ⌘K
          </kbd>
          <button
            type="submit"
            disabled={isLoading}
            className="px-6 py-2.5 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-xl font-medium hover:from-indigo-500 hover:to-purple-500 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isLoading ? (
              <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24">
                <circle
                  className="opacity-25"
                  cx="12"
                  cy="12"
                  r="10"
                  stroke="currentColor"
                  strokeWidth="4"
                  fill="none"
                />
                <path
                  className="opacity-75"
                  fill="currentColor"
                  d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                />
              </svg>
            ) : (
              "Search"
            )}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {showSuggestions && suggestions.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            className="absolute z-50 w-full mt-2 bg-gray-900/95 backdrop-blur-xl border border-white/10 rounded-2xl overflow-hidden shadow-2xl"
          >
            {suggestions.map((s) => (
              <button
                key={s.imdbID}
                type="button"
                onMouseDown={() => handleSelectSuggestion(s)}
                className="w-full flex items-center gap-3 px-4 py-3 hover:bg-white/5 transition-colors text-left"
              >
                {s.Poster && s.Poster !== "N/A" ? (
                  <img
                    src={s.Poster}
                    alt=""
                    className="w-8 h-12 object-cover rounded"
                  />
                ) : (
                  <div className="w-8 h-12 bg-white/5 rounded flex items-center justify-center text-gray-600 text-xs">
                    🎬
                  </div>
                )}
                <div>
                  <p className="text-white font-medium text-sm">{s.Title}</p>
                  <p className="text-gray-500 text-xs">{s.Year} · {s.imdbID}</p>
                </div>
              </button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>

      {error && (
        <motion.p
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-2 text-rose-400 text-sm pl-4"
        >
          {error}
        </motion.p>
      )}
    </motion.form>
  );
}
