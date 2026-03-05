"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { SearchHistoryItem } from "@/types";

interface RecentSearchesProps {
  onSelect: (id: string) => void;
}

export default function RecentSearches({ onSelect }: RecentSearchesProps) {
  const [history, setHistory] = useState<SearchHistoryItem[]>([]);

  const loadHistory = () => {
    try {
      const stored = localStorage.getItem("searchHistory");
      if (stored) setHistory(JSON.parse(stored));
    } catch {
      setHistory([]);
    }
  };

  useEffect(() => {
    loadHistory();

    const handleUpdate = () => loadHistory();
    window.addEventListener("searchHistoryUpdated", handleUpdate);
    window.addEventListener("focus", handleUpdate);

    return () => {
      window.removeEventListener("searchHistoryUpdated", handleUpdate);
      window.removeEventListener("focus", handleUpdate);
    };
  }, []);

  const clearHistory = () => {
    localStorage.removeItem("searchHistory");
    setHistory([]);
  };

  if (history.length === 0) return null;

  return (
    <motion.div
      className="mt-6 mb-4 max-w-xl mx-auto"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: 0.3 }}
    >
      <div className="flex items-center justify-between mb-3">
        <h3 className="text-sm text-gray-500 uppercase tracking-wider">
          Recent Searches
        </h3>
        <button
          onClick={clearHistory}
          className="text-xs text-gray-600 hover:text-gray-400 transition-colors"
        >
          Clear
        </button>
      </div>
      <div className="flex gap-3 overflow-x-auto pb-2">
        <AnimatePresence>
          {history.map((item) => (
            <motion.button
              key={item.id}
              onClick={() => onSelect(item.id)}
              className="flex-shrink-0 flex items-center gap-2 px-3 py-2 bg-white/5 hover:bg-white/10 border border-white/10 rounded-xl transition-colors group"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              whileHover={{ scale: 1.05 }}
            >
              {item.poster && item.poster !== "N/A" ? (
                <Image
                  src={item.poster}
                  alt={item.title}
                  width={24}
                  height={36}
                  className="rounded object-cover"
                />
              ) : (
                <div className="w-6 h-9 bg-white/10 rounded flex items-center justify-center">
                  <span className="text-[8px] text-gray-500">N/A</span>
                </div>
              )}
              <div className="text-left">
                <div className="text-sm text-gray-300 group-hover:text-white transition-colors truncate max-w-[120px]">
                  {item.title}
                </div>
                <div className="text-[10px] text-gray-600">{item.id}</div>
              </div>
            </motion.button>
          ))}
        </AnimatePresence>
      </div>
    </motion.div>
  );
}
