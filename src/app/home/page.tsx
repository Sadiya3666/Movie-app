'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/context/AuthContext';
import { Movie, FilterOptions } from '@/types';
import Header from '@/components/layout/Header';
import MovieCarousel from '@/components/movies/MovieCarousel';
import MovieGrid from '@/components/movies/MovieGrid';
import MovieModal from '@/components/movies/MovieModal';
import FilterBar from '@/components/movies/FilterBar';

export default function HomePage() {
  const { user } = useAuth();
  const router = useRouter();
  const [selectedMovie, setSelectedMovie] = useState<Movie | null>(null);
  const [showModal, setShowModal] = useState(false);

  // Movie states
  const [popularMovies, setPopularMovies] = useState<Movie[]>([]);
  const [trendingMovies, setTrendingMovies] = useState<Movie[]>([]);
  const [topRatedMovies, setTopRatedMovies] = useState<Movie[]>([]);
  const [allMovies, setAllMovies] = useState<Movie[]>([]);
  const [filteredMovies, setFilteredMovies] = useState<Movie[]>([]);

  // UI states
  const [loading, setLoading] = useState(true);
  const [searchLoading, setSearchLoading] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [filters, setFilters] = useState<FilterOptions>({
    sortBy: 'popularity',
  });

  useEffect(() => {
    if (!user) {
      router.push('/auth/login');
      return;
    }
    fetchMovies();
  }, [user, router]);

  useEffect(() => {
    console.log('Applying filters:', { searchQuery, filters, allMoviesLength: allMovies.length });
    applyFilters();
  }, [allMovies, searchQuery, filters]);

  const fetchMovies = async () => {
    setLoading(true);
    try {
      const [popularRes, trendingRes, topRatedRes] = await Promise.all([
        fetch('/api/movies/popular'),
        fetch('/api/movies/trending'),
        fetch('/api/movies/top-rated'),
      ]);

      const popularData = await popularRes.json();
      const trendingData = await trendingRes.json();
      const topRatedData = await topRatedRes.json();

      setPopularMovies(popularData.results || []);
      setTrendingMovies(trendingData.results || []);
      setTopRatedMovies(topRatedData.results || []);

      // Combine all movies for grid view
      const allMoviesCombined = [
        ...(popularData.results || []),
        ...(trendingData.results || []),
        ...(topRatedData.results || []),
      ];

      // Remove duplicates based on ID
      const uniqueMovies = allMoviesCombined.filter((movie: Movie, index: number, self: Movie[]) =>
        index === self.findIndex((m: Movie) => m.id === movie.id)
      );

      setAllMovies(uniqueMovies);
    } catch (error) {
      console.error('Error fetching movies:', error);
    } finally {
      setLoading(false);
    }
  };

  const applyFilters = async () => {
    console.log('applyFilters called with:', { searchQuery, filters, allMoviesLength: allMovies.length });

    // If there's a search query, use the search API
    if (searchQuery.trim()) {
      setSearchLoading(true);
      try {
        const searchResponse = await fetch(`/api/movies/search?query=${encodeURIComponent(searchQuery.trim())}`);
        if (searchResponse.ok) {
          const searchData = await searchResponse.json();
          let filtered = searchData.results || [];
          console.log('Search results:', filtered.length);

          // Apply additional filters to search results locally (TMDB search doesn't support them well)
          if (filters.genre) {
            filtered = filtered.filter((movie: Movie) =>
              movie.genre_ids.includes(filters.genre!)
            );
          }

          if (filters.minRating) {
            filtered = filtered.filter((movie: Movie) =>
              movie.vote_average >= filters.minRating!
            );
          }

          if (filters.year) {
            filtered = filtered.filter((movie: Movie) => {
              if (!movie.release_date) return false;
              return new Date(movie.release_date).getFullYear() === filters.year;
            });
          }

          // Apply sorting to search results
          filtered = sortMovies(filtered, filters.sortBy || 'popularity');

          setFilteredMovies(filtered);
          setSearchLoading(false);
          return;
        }
      } catch (error) {
        console.error('Error searching movies:', error);
      } finally {
        setSearchLoading(false);
      }
    }

    // If only filters are active (no search query), use the discovery API for better results
    if (filters.genre || filters.minRating || filters.year || filters.sortBy !== 'popularity') {
      setSearchLoading(true);
      try {
        const params = new URLSearchParams();
        if (filters.genre) params.append('genre', filters.genre.toString());
        if (filters.minRating) params.append('minRating', filters.minRating.toString());
        if (filters.year) params.append('year', filters.year.toString());
        if (filters.sortBy) params.append('sortBy', filters.sortBy);

        const response = await fetch(`/api/movies/discover?${params.toString()}`);
        if (response.ok) {
          const data = await response.json();
          setFilteredMovies(data.results || []);
          setSearchLoading(false);
          return;
        }
      } catch (error) {
        console.error('Error discovering movies:', error);
      } finally {
        setSearchLoading(false);
      }
    }

    // Fallback to all movies if no search and no filters (or API failed)
    setFilteredMovies([]);
    setSearchLoading(false);
  };

  // Helper function for sorting movies
  const sortMovies = (movies: Movie[], sortBy: string): Movie[] => {
    const sorted = [...movies];
    switch (sortBy) {
      case 'rating':
        return sorted.sort((a: Movie, b: Movie) => b.vote_average - a.vote_average);
      case 'release_date':
        return sorted.sort((a: Movie, b: Movie) => new Date(b.release_date).getTime() - new Date(a.release_date).getTime());
      case 'popularity':
      default:
        return sorted.sort((a: Movie, b: Movie) => b.popularity - a.popularity);
    }
  };

  const handleMovieClick = (movie: Movie) => {
    setSelectedMovie(movie);
    setShowModal(true);
  };

  const handleFilterChange = (newFilters: FilterOptions) => {
    setFilters(newFilters);
  };

  const handleSearch = (query: string) => {
    setSearchQuery(query);
  };

  const closeModal = () => {
    setShowModal(false);
    setSelectedMovie(null);
  };

  if (!user) {
    return null; // Will redirect
  }

  return (
    <div className="min-h-screen bg-linear-to-br from-gray-900 via-blue-900 to-purple-900">
      <Header />

      <main className="pt-20">
        {/* Hero Section */}
        {!searchQuery && !filters.genre && !filters.minRating && !filters.year && (
          <section className="relative h-96 mb-12">
            <div className="absolute inset-0 bg-linear-to-r from-black/70 via-black/50 to-transparent z-10"></div>

            {trendingMovies.length > 0 && (
              <div className="absolute inset-0">
                <img
                  src={`https://image.tmdb.org/t/p/w1280${trendingMovies[0].backdrop_path}`}
                  alt={trendingMovies[0].title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-linear-to-t from-gray-900 via-transparent to-transparent"></div>
              </div>
            )}

            <div className="relative z-20 container mx-auto px-4 h-full flex items-center">
              <div className="max-w-2xl">
                <h1 className="text-5xl md:text-6xl font-bold text-white mb-4">
                  {trendingMovies[0]?.title || 'Welcome to StreamFlix'}
                </h1>
                <p className="text-xl text-white/80 mb-6">
                  {trendingMovies[0]?.overview || 'Discover amazing movies and TV shows'}
                </p>
                <div className="flex space-x-4">
                  <button
                    onClick={() => handleMovieClick(trendingMovies[0])}
                    className="px-8 py-3 bg-linear-to-r from-cyan-500 to-blue-500 text-white font-semibold rounded-xl hover:from-cyan-600 hover:to-blue-600 transition-all duration-300 shadow-lg"
                  >
                    ▶️ Play Now
                  </button>
                  <button className="px-8 py-3 bg-white/10 backdrop-blur-sm text-white font-semibold rounded-xl hover:bg-white/20 transition-all duration-300 border border-white/20">
                    ℹ️ More Info
                  </button>
                </div>
              </div>
            </div>
          </section>
        )}

        <div className="container mx-auto px-4 pb-12">
          {/* Filter Bar */}
          <FilterBar
            onFilterChange={handleFilterChange}
            onSearch={handleSearch}
          />

          {/* Show filtered results or carousels */}
          {(searchQuery || filters.genre || filters.minRating || filters.year) ? (
            <div>
              <h2 className="text-3xl font-bold text-white mb-6">
                {searchQuery ? `Search Results for "${searchQuery}"` : 'Filtered Results'} ({filteredMovies.length})
              </h2>
              <MovieGrid
                movies={filteredMovies}
                onMovieClick={handleMovieClick}
                loading={searchLoading || loading}
              />
            </div>
          ) : (
            <div>
              {/* Trending Now */}
              <MovieCarousel
                title="Trending Now"
                movies={trendingMovies}
                onMovieClick={handleMovieClick}
              />

              {/* Popular Movies */}
              <MovieCarousel
                title="Popular Movies"
                movies={popularMovies}
                onMovieClick={handleMovieClick}
              />

              {/* Top Rated */}
              <MovieCarousel
                title="Top Rated"
                movies={topRatedMovies}
                onMovieClick={handleMovieClick}
              />

              {/* All Movies Grid */}
              <div className="mt-12">
                <h2 className="text-3xl font-bold text-white mb-6">All Movies</h2>
                <MovieGrid
                  movies={allMovies.slice(0, 20)}
                  onMovieClick={handleMovieClick}
                  loading={loading}
                />
              </div>
            </div>
          )}
        </div>
      </main>

      {/* Movie Modal */}
      <MovieModal
        movie={selectedMovie}
        isOpen={showModal}
        onClose={closeModal}
      />
    </div>
  );
}
