export interface User {
  id: number;
  user_id: string;
  name: string;
  email: string;
  phone_number?: string;
  password_hash: string;
  created_at: string;
  updated_at: string;
}

export interface AuthUser {
  userId: number;
  email: string;
  user_id: string;
  name?: string;
}

export interface Movie {
  id: number;
  title: string;
  poster_path: string;
  backdrop_path: string;
  overview: string;
  vote_average: number;
  release_date: string;
  genre_ids: number[];
  popularity: number;
  genres?: Array<{ id: number; name: string }>;
  runtime?: number;
  cast?: Array<{ name: string; character: string }>;
}

export interface Favorite {
  id: number;
  user_id: number;
  tmdb_movie_id: number;
  movie_title: string;
  movie_poster: string;
  created_at: string;
}

export interface FilterOptions {
  genre?: number;
  minRating?: number;
  year?: number;
  sortBy?: 'popularity' | 'rating' | 'release_date';
}

export interface AuthContextType {
  user: AuthUser | null;
  login: (email: string, password: string) => Promise<void>;
  register: (userData: RegisterData) => Promise<void>;
  logout: () => void;
  isLoading: boolean;
}

export interface RegisterData {
  user_id: string;
  name: string;
  email: string;
  password: string;
  phone_number?: string;
}
