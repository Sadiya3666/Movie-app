'use client';

import React, { useState, useEffect } from 'react';
import { Movie } from '@/types';
import { TMDB_BACKDROP_BASE, TMDB_IMAGE_BASE } from '@/lib/tmdb';

interface MovieModalProps {
  movie: Movie | null;
  isOpen: boolean;
  onClose: () => void;
}

export default function MovieModal({ movie, isOpen, onClose }: MovieModalProps) {
  const [movieDetails, setMovieDetails] = useState<Movie | null>(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (isOpen && movie && !movie.genres) {
      fetchMovieDetails();
    } else {
      setMovieDetails(movie);
    }
  }, [isOpen, movie]);

  const fetchMovieDetails = async () => {
    if (!movie) return;
    
    setLoading(true);
    try {
      const response = await fetch(`/api/movies/details/${movie.id}`);
      const data = await response.json();
      setMovieDetails(data);
    } catch (error) {
      console.error('Error fetching movie details:', error);
    } finally {
      setLoading(false);
    }
  };

  if (!isOpen || !movie) return null;

  const backdropUrl = movieDetails?.backdrop_path 
    ? `${TMDB_BACKDROP_BASE}${movieDetails.backdrop_path}` 
    : null;

  const posterUrl = movieDetails?.poster_path 
    ? `${TMDB_IMAGE_BASE}${movieDetails.poster_path}` 
    : null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-black/80 backdrop-blur-sm"
        onClick={onClose}
      ></div>

      {/* Modal Content */}
      <div className="relative z-10 w-full max-w-4xl max-h-[90vh] overflow-y-auto bg-gray-900 rounded-2xl border border-white/10 shadow-2xl">
        {/* Backdrop Image */}
        {backdropUrl && (
          <div className="relative h-64 md:h-96">
            <img
              src={backdropUrl}
              alt={movie.title}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-linear-to-t from-gray-900 via-transparent to-transparent"></div>
          </div>
        )}

        <div className="relative p-6 md:p-8">
          {/* Close Button */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 p-2 bg-white/10 backdrop-blur-sm rounded-full hover:bg-white/20 transition-colors duration-300 border border-white/20"
          >
            <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>

          <div className="flex flex-col md:flex-row gap-6">
            {/* Poster */}
            {posterUrl && (
              <div className="shrink-0">
                <img
                  src={posterUrl}
                  alt={movie.title}
                  className="w-48 h-72 object-cover rounded-xl shadow-xl"
                />
              </div>
            )}

            {/* Movie Info */}
            <div className="flex-1">
              <h1 className="text-3xl md:text-4xl font-bold text-white mb-4">
                {movie.title}
              </h1>

              <div className="flex flex-wrap items-center gap-4 mb-6">
                <div className="flex items-center space-x-1">
                  <span className="text-yellow-400">⭐</span>
                  <span className="text-white font-semibold">
                    {movie.vote_average.toFixed(1)}
                  </span>
                </div>
                <span className="text-white/60">|</span>
                <span className="text-white/80">
                  {new Date(movie.release_date).getFullYear()}
                </span>
                {movieDetails?.runtime && (
                  <>
                    <span className="text-white/60">|</span>
                    <span className="text-white/80">
                      {Math.floor(movieDetails.runtime / 60)}h {movieDetails.runtime % 60}m
                    </span>
                  </>
                )}
              </div>

              {/* Genres */}
              {movieDetails?.genres && movieDetails.genres.length > 0 && (
                <div className="flex flex-wrap gap-2 mb-6">
                  {movieDetails.genres.map((genre) => (
                    <span
                      key={genre.id}
                      className="px-3 py-1 bg-cyan-500/20 text-cyan-300 rounded-full text-sm border border-cyan-500/30"
                    >
                      {genre.name}
                    </span>
                  ))}
                </div>
              )}

              {/* Overview */}
              <div className="mb-6">
                <h3 className="text-xl font-semibold text-white mb-3">Synopsis</h3>
                <p className="text-white/80 leading-relaxed">
                  {movie.overview || 'No synopsis available.'}
                </p>
              </div>

              {/* Cast */}
              {movieDetails?.cast && movieDetails.cast.length > 0 && (
                <div className="mb-6">
                  <h3 className="text-xl font-semibold text-white mb-3">Cast</h3>
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                    {movieDetails.cast.slice(0, 6).map((member, index) => (
                      <div key={index} className="text-white/70 text-sm">
                        <span className="font-medium text-white">{member.name}</span>
                        <span className="text-white/50 ml-2">as {member.character}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Action Buttons */}
              <div className="flex flex-wrap gap-4">
                <button 
                  onClick={() => {
                    alert(`🎬 Playing: ${movie.title}\n\nIn a real app, this would start streaming the movie with full video player.`);
                  }}
                  className="px-6 py-3 bg-linear-to-r from-cyan-500 to-blue-500 text-white font-semibold rounded-xl hover:from-cyan-600 hover:to-blue-600 transition-all duration-300 shadow-lg"
                >
                  ▶️ Play Now
                </button>
                <button 
                  onClick={() => {
                    alert(`❤️ Added to Favorites: ${movie.title}\n\nIn a real app, this would save the movie to your favorites list.`);
                  }}
                  className="px-6 py-3 bg-white/10 backdrop-blur-sm text-white font-semibold rounded-xl hover:bg-white/20 transition-all duration-300 border border-white/20"
                >
                  + Add to Favorites
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
