const TMDB_BASE_URL = 'https://api.themoviedb.org/3';
const API_KEY = process.env.NEXT_PUBLIC_TMDB_API_KEY;
const READ_TOKEN = process.env.NEXT_PUBLIC_TMDB_READ_TOKEN;

export interface TMDBMovie {
  id: number;
  title: string;
  poster_path: string;
  backdrop_path: string;
  overview: string;
  vote_average: number;
  release_date: string;
  genre_ids: number[];
  popularity: number;
}

export interface TMDBResponse {
  results: TMDBMovie[];
  page: number;
  total_pages: number;
  total_results: number;
}

export interface TMDBMovieDetails extends TMDBMovie {
  genres: Array<{ id: number; name: string }>;
  runtime: number;
  cast?: Array<{ name: string; character: string }>;
}

async function fetchTMDB(endpoint: string, options: RequestInit = {}) {
  const url = `${TMDB_BASE_URL}${endpoint}`;
  const headers = {
    Authorization: `Bearer ${READ_TOKEN}`,
    'Content-Type': 'application/json',
    ...options.headers,
  };

  try {
    const response = await fetch(url, { ...options, headers });
    if (!response.ok) {
      throw new Error(`TMDB API error: ${response.status} ${response.statusText}`);
    }
    return await response.json();
  } catch (error) {
    console.error('TMDB API fetch error:', error);
    throw error;
  }
}

export async function fetchPopularMovies(page = 1): Promise<TMDBResponse> {
  return fetchTMDB(`/movie/popular?page=${page}`);
}

export async function fetchTopRatedMovies(page = 1): Promise<TMDBResponse> {
  return fetchTMDB(`/movie/top_rated?page=${page}`);
}

export async function fetchTrendingMovies(page = 1): Promise<TMDBResponse> {
  return fetchTMDB(`/trending/movie/week?page=${page}`);
}

export async function searchMovies(query: string, page = 1): Promise<TMDBResponse> {
  return fetchTMDB(`/search/movie?query=${encodeURIComponent(query)}&page=${page}`);
}

export async function fetchMovieDetails(movieId: number): Promise<TMDBMovieDetails> {
  const [movieDetails, credits] = await Promise.all([
    fetchTMDB(`/movie/${movieId}`),
    fetchTMDB(`/movie/${movieId}/credits`)
  ]);

  return {
    ...movieDetails,
    cast: credits.cast?.slice(0, 10).map((member: any) => ({
      name: member.name,
      character: member.character
    }))
  };
}

export async function fetchMoviesByGenre(genreId: number, page = 1): Promise<TMDBResponse> {
  return fetchTMDB(`/discover/movie?with_genres=${genreId}&page=${page}`);
}

export async function discoverMovies(filters: {
  genre?: number;
  minRating?: number;
  year?: number;
  sortBy?: string;
  page?: number;
}): Promise<TMDBResponse> {
  let endpoint = `/discover/movie?page=${filters.page || 1}`;

  if (filters.genre) {
    endpoint += `&with_genres=${filters.genre}`;
  }

  if (filters.minRating) {
    endpoint += `&vote_average.gte=${filters.minRating}`;
  }

  if (filters.year) {
    endpoint += `&primary_release_year=${filters.year}`;
  }

  const sortMap: Record<string, string> = {
    'popularity': 'popularity.desc',
    'rating': 'vote_average.desc',
    'release_date': 'primary_release_date.desc'
  };

  const sortBy = sortMap[filters.sortBy || 'popularity'] || 'popularity.desc';
  endpoint += `&sort_by=${sortBy}`;

  return fetchTMDB(endpoint);
}

export const TMDB_IMAGE_BASE = 'https://image.tmdb.org/t/p/w500';
export const TMDB_BACKDROP_BASE = 'https://image.tmdb.org/t/p/w1280';
