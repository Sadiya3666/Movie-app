'use client';

import React, { useState, useEffect } from 'react';
import { FilterOptions } from '@/types';

interface FilterBarProps {
  onFilterChange: (filters: FilterOptions) => void;
  onSearch: (query: string) => void;
}

const GENRES = [
  { id: 28, name: 'Action' },
  { id: 12, name: 'Adventure' },
  { id: 16, name: 'Animation' },
  { id: 35, name: 'Comedy' },
  { id: 80, name: 'Crime' },
  { id: 99, name: 'Documentary' },
  { id: 18, name: 'Drama' },
  { id: 10751, name: 'Family' },
  { id: 14, name: 'Fantasy' },
  { id: 36, name: 'History' },
  { id: 27, name: 'Horror' },
  { id: 10402, name: 'Music' },
  { id: 9648, name: 'Mystery' },
  { id: 10749, name: 'Romance' },
  { id: 878, name: 'Science Fiction' },
  { id: 10770, name: 'TV Movie' },
  { id: 53, name: 'Thriller' },
  { id: 10752, name: 'War' },
  { id: 37, name: 'Western' },
];

export default function FilterBar({ onFilterChange, onSearch }: FilterBarProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [debouncedSearch, setDebouncedSearch] = useState('');
  const [filters, setFilters] = useState<FilterOptions>({
    genre: undefined,
    minRating: undefined,
    year: undefined,
    sortBy: 'popularity',
  });

  // Debounce search query
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(searchQuery);
    }, 300); // 300ms delay

    return () => clearTimeout(timer);
  }, [searchQuery]);

  // Trigger search when debounced query changes
  useEffect(() => {
    onSearch(debouncedSearch);
  }, [debouncedSearch, onSearch]);

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const query = e.target.value;
    setSearchQuery(query);
  };

  const handleFilterChange = (key: keyof FilterOptions, value: any) => {
    console.log('Filter changed:', key, value);
    const newFilters = { ...filters, [key]: value };
    setFilters(newFilters);
    onFilterChange(newFilters);
  };

  const clearFilters = () => {
    setSearchQuery('');
    const clearedFilters: FilterOptions = {
      genre: undefined,
      minRating: undefined,
      year: undefined,
      sortBy: 'popularity',
    };
    setFilters(clearedFilters);
    onFilterChange(clearedFilters);
    onSearch('');
  };

  const currentYear = new Date().getFullYear();
  const years = Array.from({ length: 50 }, (_, i) => currentYear - i);

  return (
    <div className="bg-white/10 backdrop-blur-lg rounded-2xl border border-white/20 p-6 mb-8">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
        {/* Search */}
        <div className="lg:col-span-2">
          <label className="block text-white/80 text-sm font-medium mb-2">
            Search Movies
          </label>
          <input
            type="text"
            value={searchQuery}
            onChange={handleSearchChange}
            placeholder="Search by title or description..."
            className="w-full px-4 py-2 bg-white/10 border border-white/20 rounded-xl text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-cyan-400 focus:border-transparent backdrop-blur-sm transition duration-300"
          />
        </div>

        {/* Genre Filter */}
        <div>
          <label className="block text-white/80 text-sm font-medium mb-2">
            Genre
          </label>
          <select
            value={filters.genre || ''}
            onChange={(e) => handleFilterChange('genre', e.target.value ? parseInt(e.target.value) : undefined)}
            className="w-full px-4 py-2 bg-white/10 border border-white/20 rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-cyan-400 focus:border-transparent backdrop-blur-sm transition duration-300"
          >
            <option value="">All Genres</option>
            {GENRES.map((genre) => (
              <option key={genre.id} value={genre.id} className="bg-gray-800">
                {genre.name}
              </option>
            ))}
          </select>
        </div>

        {/* Rating Filter */}
        <div>
          <label className="block text-white/60 text-xs font-semibold uppercase tracking-wider mb-2">
            Min Rating
          </label>
          <select
            value={filters.minRating || ''}
            onChange={(e) => handleFilterChange('minRating', e.target.value ? parseFloat(e.target.value) : undefined)}
            className="w-full px-4 py-3 bg-black/20 border border-white/10 rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-cyan-500/50 focus:border-cyan-500/50 backdrop-blur-md transition-all duration-300 cursor-pointer appearance-none"
          >
            <option value="">Any Rating</option>
            <option value="9">9+ ⭐ Exceptional</option>
            <option value="8">8+ ⭐ Great</option>
            <option value="7">7+ ⭐ Good</option>
            <option value="6">6+ ⭐ Decent</option>
            <option value="5">5+ ⭐ Average</option>
          </select>
        </div>

        {/* Sort By */}
        <div>
          <label className="block text-white/60 text-xs font-semibold uppercase tracking-wider mb-2">
            Sort By
          </label>
          <select
            value={filters.sortBy}
            onChange={(e) => handleFilterChange('sortBy', e.target.value as FilterOptions['sortBy'])}
            className="w-full px-4 py-3 bg-black/20 border border-white/10 rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-cyan-500/50 focus:border-cyan-500/50 backdrop-blur-md transition-all duration-300 cursor-pointer appearance-none"
          >
            <option value="popularity">Popularity</option>
            <option value="rating">Rating</option>
            <option value="release_date">Release Date</option>
          </select>
        </div>
      </div>

      {/* Year Filter and Clear Button */}
      <div className="relative z-10 mt-6 flex flex-col sm:flex-row gap-6 items-end">
        <div className="w-full sm:w-auto">
          <label className="block text-white/60 text-xs font-semibold uppercase tracking-wider mb-2">
            Release Year
          </label>
          <select
            value={filters.year || ''}
            onChange={(e) => handleFilterChange('year', e.target.value ? parseInt(e.target.value) : undefined)}
            className="w-full sm:w-48 px-4 py-3 bg-black/20 border border-white/10 rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-cyan-500/50 focus:border-cyan-500/50 backdrop-blur-md transition-all duration-300 cursor-pointer appearance-none"
          >
            <option value="">Any Year</option>
            {years.map((year) => (
              <option key={year} value={year} className="bg-gray-900 text-white">
                {year}
              </option>
            ))}
          </select>
        </div>

        <div className="flex-1"></div>

        <button
          onClick={clearFilters}
          className="px-6 py-3 bg-red-500/10 hover:bg-red-500/20 text-red-400 font-semibold rounded-xl border border-red-500/20 hover:border-red-500/40 transition-all duration-300 flex items-center justify-center group/btn"
        >
          <span className="mr-2 group-hover/btn:rotate-180 transition-transform duration-500">🔄</span>
          Clear All Filters
        </button>
      </div>
    </div>
  );
}
