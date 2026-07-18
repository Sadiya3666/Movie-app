'use client';

import React, { useState } from 'react';
import { Movie } from '@/types';
import { TMDB_IMAGE_BASE } from '@/lib/tmdb';

interface MovieCardProps {
  movie: Movie;
  onClick?: (movie: Movie) => void;
}

export default function MovieCard({ movie, onClick }: MovieCardProps) {
  const [imageError, setImageError] = useState(false);

  const handleClick = () => {
    if (onClick) {
      onClick(movie);
    }
  };

  const posterUrl = movie.poster_path 
    ? `${TMDB_IMAGE_BASE}${movie.poster_path}` 
    : null;

  return (
    <div
      className="relative group cursor-pointer transform transition-all duration-300 hover:scale-105"
      onClick={handleClick}
    >
      <div className="relative overflow-hidden rounded-xl bg-gray-800 aspect-2/3">
        {posterUrl && !imageError ? (
          <img
            src={posterUrl}
            alt={movie.title}
            className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
            onError={() => setImageError(true)}
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center bg-linear-to-br from-gray-700 to-gray-900">
            <div className="text-center p-4">
              <div className="text-4xl mb-2">🎬</div>
              <p className="text-white/70 text-sm line-clamp-3">{movie.title}</p>
            </div>
          </div>
        )}
        
        {/* Hover overlay */}
        <div className="absolute inset-0 bg-linear-to-t from-black/80 via-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <div className="absolute bottom-0 left-0 right-0 p-4">
            <h3 className="text-white font-semibold text-sm mb-2 line-clamp-2">
              {movie.title}
            </h3>
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center space-x-1">
                <span className="text-yellow-400 text-sm">⭐</span>
                <span className="text-white text-sm">{movie.vote_average ? movie.vote_average.toFixed(1) : 'N/A'}</span>
              </div>
              <span className="text-white/60 text-xs">
                {movie.release_date ? new Date(movie.release_date).getFullYear() : 'N/A'}
              </span>
            </div>
            
            {/* Action Buttons */}
            <div className="flex space-x-2">
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  // Play functionality - for demo, we'll show alert
                  alert(`🎬 Playing: ${movie.title}\n\nIn a real app, this would start streaming the movie.`);
                }}
                className="flex-1 bg-cyan-500 hover:bg-cyan-600 text-white text-xs font-medium py-2 px-3 rounded-lg transition-colors duration-200 flex items-center justify-center"
              >
                <span className="mr-1">▶️</span>
                Play
              </button>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  handleClick(); // This will open the modal with more info
                }}
                className="flex-1 bg-white/20 hover:bg-white/30 text-white text-xs font-medium py-2 px-3 rounded-lg transition-colors duration-200 flex items-center justify-center backdrop-blur-sm"
              >
                <span className="mr-1">ℹ️</span>
                More Info
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
