"use client";

import { useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import SearchBar from "@/components/SearchBar";
import MovieCard from "@/components/MovieCard";
import SentimentCard from "@/components/SentimentCard";
import LoadingSkeleton from "@/components/LoadingSkeleton";
import RecentSearches from "@/components/RecentSearches";
import { MovieData, SentimentAnalysis, SearchHistoryItem } from "@/types";

type AppState = "idle" | "loading" | "results" | "error";

export default function Home() {
  const [appState, setAppState] = useState<AppState>("idle");
  const [movie, setMovie] = useState<MovieData | null>(null);
  const [analysis, setAnalysis] = useState<SentimentAnalysis | null>(null);
  const [reviewsUsed, setReviewsUsed] = useState(0);
  const [error, setError] = useState("");
  const [analysisLoading, setAnalysisLoading] = useState(false);

  const saveToHistory = useCallback((movieData: MovieData) => {
    try {
      const item: SearchHistoryItem = {
        id: movieData.imdbID,
        title: movieData.Title,
        poster: movieData.Poster,
        timestamp: Date.now(),
      };
      const stored = localStorage.getItem("searchHistory");
      const history: SearchHistoryItem[] = stored ? JSON.parse(stored) : [];
      const filtered = history.filter((h) => h.id !== item.id);
      const updated = [item, ...filtered].slice(0, 10);
      localStorage.setItem("searchHistory", JSON.stringify(updated));
      window.dispatchEvent(new Event("searchHistoryUpdated"));
    } catch {
      // localStorage may be unavailable in some environments
    }
  }, []);

  // Two-phase fetch: first load movie details (fast), then stream in AI analysis.
  // This lets the user see movie info immediately while sentiment loads in the background.
  const handleSearch = useCallback(
    async (id: string) => {
      setAppState("loading");
      setError("");
      setMovie(null);
      setAnalysis(null);
      setReviewsUsed(0);
      setAnalysisLoading(false);

      try {
        const movieRes = await fetch(`/api/movie?id=${id}`);
        const movieJson = await movieRes.json();

        if (!movieRes.ok) {
          throw new Error(movieJson.error || "Failed to fetch movie");
        }

        setMovie(movieJson.movie);
        setAppState("results");
        saveToHistory(movieJson.movie);

        setAnalysisLoading(true);
        const analysisRes = await fetch(`/api/analyze?id=${id}`);
        const analysisJson = await analysisRes.json();

        if (analysisRes.ok && analysisJson.analysis) {
          setAnalysis(analysisJson.analysis);
          setReviewsUsed(analysisJson.reviewsUsed);
        }
      } catch (err) {
        const message =
          err instanceof Error ? err.message : "Something went wrong";
        setError(message);
        setAppState("error");
      } finally {
        setAnalysisLoading(false);
      }
    },
    [saveToHistory]
  );

  return (
    <main className="min-h-screen relative overflow-hidden">
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-indigo-500/5 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-purple-500/5 rounded-full blur-3xl" />
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-4 py-8 sm:py-12">
        <motion.div
          className="text-center mb-8"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h1 className="text-4xl sm:text-5xl font-bold bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400 bg-clip-text text-transparent mb-3">
            AI Movie Insight Builder
          </h1>
          <p className="text-gray-400 text-lg max-w-lg mx-auto">
            Search any movie by name or IMDb ID for AI-powered insights
            and audience sentiment analysis
          </p>
        </motion.div>

        <SearchBar onSearch={handleSearch} isLoading={appState === "loading"} />

        <RecentSearches onSelect={handleSearch} />

        <AnimatePresence mode="wait">
          {appState === "loading" && (
            <motion.div
              key="loading"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <LoadingSkeleton />
            </motion.div>
          )}

          {appState === "error" && (
            <motion.div
              key="error"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              className="mt-12 text-center"
            >
              <div className="inline-block p-8 bg-white/5 backdrop-blur-xl border border-rose-500/20 rounded-2xl max-w-md">
                <svg
                  className="w-12 h-12 mx-auto mb-4 text-rose-400"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={1.5}
                    d="M12 9v3.75m9-.75a9 9 0 11-18 0 9 9 0 0118 0zm-9 3.75h.008v.008H12v-.008z"
                  />
                </svg>
                <p className="text-rose-400 text-lg font-medium">{error}</p>
                <p className="text-gray-500 mt-2 text-sm">
                  Double-check the IMDb ID and try again
                </p>
              </div>
            </motion.div>
          )}

          {appState === "results" && movie && (
            <motion.div
              key="results"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="mt-10"
            >
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="lg:col-span-2">
                  <MovieCard movie={movie} />
                </div>
                <div className="lg:col-span-1">
                  <SentimentCard
                    analysis={analysis}
                    isLoading={analysisLoading}
                    reviewsUsed={reviewsUsed}
                  />
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <footer className="mt-16 pb-8 text-center">
          <p className="text-gray-600 text-sm">
            Built with Next.js, Groq AI & OMDB API
          </p>
        </footer>
      </div>
    </main>
  );
}
