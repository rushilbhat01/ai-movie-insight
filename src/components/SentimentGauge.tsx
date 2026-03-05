"use client";

import { motion } from "framer-motion";

interface SentimentGaugeProps {
  sentiment: "positive" | "mixed" | "negative";
  confidence: number;
}

const GAUGE_CONFIG = {
  positive: { color: "#10b981" },
  mixed: { color: "#f59e0b" },
  negative: { color: "#f43f5e" },
};

export default function SentimentGauge({
  sentiment,
  confidence,
}: SentimentGaugeProps) {
  const config = GAUGE_CONFIG[sentiment];

  // SVG arc math: draws a semi-circle gauge from left (180°) sweeping clockwise.
  // The arc fills proportionally to the confidence value (0→empty, 1→full semi-circle).
  // Color indicates sentiment type; arc length indicates how confident the model is.
  const radius = 60;
  const cx = 75;
  const cy = 75;
  const startAngle = Math.PI; // 180° (left side of semi-circle)
  const endAngle = startAngle + Math.PI * confidence;

  // Convert polar to cartesian for SVG arc start/end points
  const x1 = cx + radius * Math.cos(startAngle);
  const y1 = cy + radius * Math.sin(startAngle);
  const x2 = cx + radius * Math.cos(endAngle);
  const y2 = cy + radius * Math.sin(endAngle);

  // SVG arc flag: use large-arc when sweep > 180°
  const largeArc = endAngle - startAngle > Math.PI ? 1 : 0;

  const arcPath = `M ${x1} ${y1} A ${radius} ${radius} 0 ${largeArc} 1 ${x2} ${y2}`;

  // Background track: always a full semi-circle
  const bgEndAngle = startAngle + Math.PI;
  const bx2 = cx + radius * Math.cos(bgEndAngle);
  const by2 = cy + radius * Math.sin(bgEndAngle);
  const bgPath = `M ${x1} ${y1} A ${radius} ${radius} 0 1 1 ${bx2} ${by2}`;

  return (
    <div className="flex flex-col items-center">
      <svg width="150" height="90" viewBox="0 0 150 90">
        <path
          d={bgPath}
          fill="none"
          stroke="rgba(255,255,255,0.05)"
          strokeWidth="10"
          strokeLinecap="round"
        />
        <motion.path
          d={arcPath}
          fill="none"
          stroke={config.color}
          strokeWidth="10"
          strokeLinecap="round"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 1 }}
          transition={{ duration: 1.2, delay: 0.3, ease: "easeOut" }}
        />
        <text
          x={cx}
          y={cy - 8}
          textAnchor="middle"
          className="fill-current text-white"
          fontSize="22"
          fontWeight="bold"
        >
          {Math.round(confidence * 100)}%
        </text>
      </svg>
    </div>
  );
}
