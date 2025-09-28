export interface Movie {
  id: number;
  original_title: string;
  title?: string;
  name?: string;
  poster_path: string | null;
  backdrop_path: string | null;
  overview: string;
  release_date: string;
  first_air_date?: string;
  vote_average: number;
  vote_count: number;
  popularity: number;
  adult: boolean;
  video: boolean;
  genre_ids: number[];
  original_language: string;
  original_name?: string;
}

export interface MovieResponse {
  page: number;
  results: Movie[];
  total_pages: number;
  total_results: number;
}

export interface ApiResponse<T> {
  data: T;
  error?: string;
  isLoading?: boolean;
}

export type MovieCategory = 'Popular Movies' | 'Now Playing' | 'Top Rated' | 'Upcoming';
