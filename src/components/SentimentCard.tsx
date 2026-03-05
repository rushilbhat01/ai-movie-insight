"use client";

import { motion } from "framer-motion";
import { SentimentAnalysis } from "@/types";
import TypewriterText from "@/components/TypewriterText";
import SentimentGauge from "@/components/SentimentGauge";

interface SentimentCardProps {
  analysis: SentimentAnalysis | null;
  isLoading: boolean;
  reviewsUsed: number;
}

const SENTIMENT_CONFIG = {
  positive: {
    emoji: "👍",
    bg: "bg-emerald-500/10",
    border: "border-emerald-500/20",
    text: "text-emerald-400",
    bar: "bg-emerald-500",
    label: "Positive",
  },
  mixed: {
    emoji: "🤔",
    bg: "bg-amber-500/10",
    border: "border-amber-500/20",
    text: "text-amber-400",
    bar: "bg-amber-500",
    label: "Mixed",
  },
  negative: {
    emoji: "👎",
    bg: "bg-rose-500/10",
    border: "border-rose-500/20",
    text: "text-rose-400",
    bar: "bg-rose-500",
    label: "Negative",
  },
};

export default function SentimentCard({
  analysis,
  isLoading,
  reviewsUsed,
}: SentimentCardProps) {
  if (isLoading) {
    return (
      <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-6">
        <div className="animate-pulse space-y-4">
          <div className="h-6 bg-white/10 rounded w-3/4" />
          <div className="h-16 bg-white/5 rounded-xl w-1/2" />
          <div className="h-1.5 bg-white/5 rounded-full" />
          <div className="space-y-2">
            <div className="h-4 bg-white/10 rounded w-full" />
            <div className="h-4 bg-white/10 rounded w-5/6" />
            <div className="h-4 bg-white/10 rounded w-4/6" />
          </div>
          <div className="flex gap-2 flex-wrap">
            <div className="h-8 bg-white/10 rounded-full w-20" />
            <div className="h-8 bg-white/10 rounded-full w-24" />
            <div className="h-8 bg-white/10 rounded-full w-16" />
          </div>
        </div>
        <p className="text-gray-500 text-sm mt-4 text-center animate-pulse">
          AI is analyzing audience sentiment...
        </p>
      </div>
    );
  }

  if (!analysis) {
    return (
      <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-6 text-center">
        <svg
          className="w-10 h-10 mx-auto mb-3 text-gray-600"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={1.5}
            d="M9.75 3.104v5.714a2.25 2.25 0 01-.659 1.591L5 14.5M9.75 3.104c-.251.023-.501.05-.75.082m.75-.082a24.301 24.301 0 014.5 0m0 0v5.714c0 .597.237 1.17.659 1.591L19.8 15.3M14.25 3.104c.251.023.501.05.75.082M19.8 15.3l-1.57.393A9.065 9.065 0 0112 15a9.065 9.065 0 00-6.23.693L5 14.5m14.8.8l1.402 1.402c1.232 1.232.65 3.318-1.067 3.611l-.772.129a36.475 36.475 0 01-15.126 0l-.772-.129c-1.717-.293-2.3-2.379-1.067-3.611L5 14.5"
          />
        </svg>
        <p className="text-gray-500">Sentiment analysis unavailable</p>
      </div>
    );
  }

  const config = SENTIMENT_CONFIG[analysis.sentiment];

  return (
    <motion.div
      className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-6"
      initial={{ opacity: 0, x: 30 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.5, delay: 0.2 }}
    >
      <h3 className="text-sm text-gray-500 uppercase tracking-wider mb-4">
        AI Sentiment Analysis
      </h3>

      <div
        className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl ${config.bg} ${config.border} border mb-4`}
      >
        <span className="text-xl">{config.emoji}</span>
        <span className={`font-semibold text-lg ${config.text}`}>
          {config.label}
        </span>
      </div>

      <SentimentGauge
        sentiment={analysis.sentiment}
        confidence={analysis.confidence}
      />

      <div className="mb-4 mt-2">
        <div className="flex justify-between text-xs text-gray-500 mb-1">
          <span>Confidence</span>
          <span>{Math.round(analysis.confidence * 100)}%</span>
        </div>
        <div className="h-1.5 bg-white/5 rounded-full overflow-hidden">
          <motion.div
            className={`h-full rounded-full ${config.bar}`}
            initial={{ width: 0 }}
            animate={{ width: `${analysis.confidence * 100}%` }}
            transition={{ duration: 1, delay: 0.5 }}
          />
        </div>
      </div>

      <p className="text-gray-300 leading-relaxed mb-4">
        <TypewriterText text={analysis.summary} speed={12} />
      </p>

      {analysis.keyThemes.length > 0 && (
        <div>
          <h4 className="text-xs text-gray-500 uppercase tracking-wider mb-2">
            Key Themes
          </h4>
          <div className="flex flex-wrap gap-2">
            {analysis.keyThemes.map((theme, index) => (
              <motion.span
                key={theme}
                className="px-3 py-1 bg-purple-500/10 text-purple-300 rounded-full text-sm border border-purple-500/20"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.3 + index * 0.1 }}
              >
                {theme}
              </motion.span>
            ))}
          </div>
        </div>
      )}

      {reviewsUsed > 0 && (
        <p className="text-xs text-gray-600 mt-4">
          Based on {reviewsUsed} audience review{reviewsUsed !== 1 ? "s" : ""}
        </p>
      )}
    </motion.div>
  );
}
