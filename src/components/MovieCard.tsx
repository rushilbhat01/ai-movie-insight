"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { MovieData } from "@/types";

interface MovieCardProps {
  movie: MovieData;
}

export default function MovieCard({ movie }: MovieCardProps) {
  const castMembers = movie.Actors.split(",").map((a) => a.trim());

  return (
    <motion.div
      className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl overflow-hidden"
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <div className="flex flex-col sm:flex-row gap-0">
        <div className="w-full sm:w-56 md:w-64 flex-shrink-0">
          {movie.Poster && movie.Poster !== "N/A" ? (
            <div className="relative aspect-[2/3]">
              <Image
                src={movie.Poster}
                alt={`${movie.Title} poster`}
                fill
                className="object-cover"
                sizes="(max-width: 640px) 100vw, 256px"
                priority
              />
            </div>
          ) : (
            <div className="aspect-[2/3] bg-white/5 flex items-center justify-center">
              <svg
                className="w-16 h-16 text-gray-600"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={1}
                  d="M15.75 10.5l4.72-4.72a.75.75 0 011.28.53v11.38a.75.75 0 01-1.28.53l-4.72-4.72M4.5 18.75h9a2.25 2.25 0 002.25-2.25v-9a2.25 2.25 0 00-2.25-2.25h-9A2.25 2.25 0 002.25 7.5v9a2.25 2.25 0 002.25 2.25z"
                />
              </svg>
            </div>
          )}
        </div>

        <div className="flex-1 min-w-0 p-6">
          <div className="flex items-start justify-between gap-4 mb-4">
            <div>
              <h2 className="text-2xl sm:text-3xl font-bold text-white">
                {movie.Title}
              </h2>
              <div className="flex items-center gap-3 mt-2 text-gray-400 flex-wrap">
                {movie.Year !== "N/A" && <span>{movie.Year}</span>}
                {movie.Runtime !== "N/A" && (
                  <>
                    <span className="text-gray-600">•</span>
                    <span>{movie.Runtime}</span>
                  </>
                )}
                {movie.Rated !== "N/A" && (
                  <>
                    <span className="text-gray-600">•</span>
                    <span className="px-2 py-0.5 bg-white/10 rounded text-xs font-medium">
                      {movie.Rated}
                    </span>
                  </>
                )}
              </div>
            </div>
            {movie.imdbRating !== "N/A" && (
              <div className="flex-shrink-0 text-center">
                <div className="text-3xl font-bold text-amber-400">
                  {movie.imdbRating}
                </div>
                <div className="text-xs text-gray-500">IMDb</div>
              </div>
            )}
          </div>

          {movie.Genre !== "N/A" && (
            <div className="flex flex-wrap gap-2 mb-4">
              {movie.Genre.split(",").map((genre) => (
                <span
                  key={genre.trim()}
                  className="px-3 py-1 bg-indigo-500/10 text-indigo-300 rounded-full text-sm border border-indigo-500/20"
                >
                  {genre.trim()}
                </span>
              ))}
            </div>
          )}

          {movie.Plot !== "N/A" && (
            <p className="text-gray-300 leading-relaxed mb-4">{movie.Plot}</p>
          )}

          {movie.Director !== "N/A" && (
            <div className="mb-4">
              <span className="text-gray-500 text-sm">Directed by </span>
              <span className="text-white font-medium">{movie.Director}</span>
            </div>
          )}

          {movie.Actors !== "N/A" && castMembers.length > 0 && (
            <div>
              <h3 className="text-sm text-gray-500 mb-2 uppercase tracking-wider">
                Cast
              </h3>
              <div className="flex flex-wrap gap-2">
                {castMembers.map((actor) => (
                  <motion.span
                    key={actor}
                    className="px-3 py-1.5 bg-white/5 border border-white/10 rounded-lg text-sm text-gray-300"
                    whileHover={{ scale: 1.05, backgroundColor: "rgba(255,255,255,0.1)" }}
                  >
                    {actor}
                  </motion.span>
                ))}
              </div>
            </div>
          )}

          {movie.Ratings.length > 0 && (
            <div className="mt-4 pt-4 border-t border-white/5">
              <div className="flex flex-wrap gap-6">
                {movie.Ratings.map((rating) => (
                  <div key={rating.Source} className="text-center">
                    <div className="text-sm font-semibold text-white">
                      {rating.Value}
                    </div>
                    <div className="text-xs text-gray-500 max-w-[100px]">
                      {rating.Source}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {movie.Awards !== "N/A" && (
            <div className="mt-4 pt-4 border-t border-white/5">
              <div className="flex items-center gap-2 text-amber-400/80">
                <svg
                  className="w-4 h-4"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                </svg>
                <span className="text-sm">{movie.Awards}</span>
              </div>
            </div>
          )}
        </div>
      </div>
    </motion.div>
  );
}
