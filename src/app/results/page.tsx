"use client"
import React, { useEffect, useState } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import Header from '@/components/header';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { 
  useSearchMoviesMutation
} from '@/lib/api/apiSlice';
import { Movie, MovieCategory, MovieResponse } from '@/types/movie';

const ResultsPage = () => {
  const searchParams = useSearchParams();
  const router = useRouter();
  const type = searchParams.get('type') as MovieCategory | null;
  const searchQuery = searchParams.get('query');
  
  const [movies, setMovies] = useState<Movie[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  // API mutations
  const [searchMovies] = useSearchMoviesMutation();

  console.log("Move0------- : ", searchMovies)

  const typeMap: Record<MovieCategory, string> = {
    'Movies': 'Movies',
    'Series': 'Series', 
    'Episodes': 'Episodes'
  };

  useEffect(() => {
    const fetchMovies = async () => {
      try {
        setLoading(true);
        let response;

        // Check if it's a search query or type
        if (searchQuery) {
          response = await searchMovies({ query: searchQuery, page: 1 });
        } else if (type && typeMap[type]) {
          // For category browsing, try different approaches
          try {
            // First try with a generic search term
            const searchTerm = type === 'Movies' ? 'action' : type === 'Series' ? 'drama' : 'comedy';
            response = await searchMovies({ query: searchTerm, type: typeMap[type], page: 1 });
          } catch (error) {
            // If that fails, try with empty query (some APIs might handle this differently)
            response = await searchMovies({ query: '', type: typeMap[type], page: 1 });
          }
        } else {
          setError('Invalid type or search query');
          setLoading(false);
          return;
        }
        
        
        // Handle different possible response structures
        let moviesData: Movie[] = [];
        if (response.data) {
          // Check if data is an array or has a results property
          if (Array.isArray(response.data)) {
            moviesData = response.data as Movie[];
          } else if (response.data.results && Array.isArray(response.data.results)) {
            moviesData = response.data.results as Movie[];
          } else if (response.data.movies && Array.isArray(response.data.movies)) {
            moviesData = response.data.movies as Movie[];
          } else if (response.data.data && Array.isArray(response.data.data)) {
            moviesData = response.data.data as Movie[];
          } else {
           
            setError(`Unexpected data structure from API. Available keys: ${Object.keys(response.data).join(', ')}`);
            return;
          }
        } else {
          setError('No data received from API');
          return;
        }
        
        setMovies(moviesData);
      } catch (err: any) {
        
        // Handle specific error cases
        if (err?.data?.error) {
          setError(`API Error: ${err.data.error}`);
        } else if (err?.status === 400) {
          setError('Bad request - please check your search parameters');
        } else if (err?.status === 404) {
          setError('API endpoint not found');
        } else if (err?.status === 500) {
          setError('Server error - please try again later');
        } else {
          setError('Error fetching movies');
        }
      } finally {
        setLoading(false);
      }
    };

    fetchMovies();
  }, [type, searchQuery, searchMovies]);

  const handleBack = () => {
    router.push('/');
  };

  if (loading) {
    return (
      <div 
        className="min-h-screen bg-black flex flex-col items-center justify-center p-4 relative overflow-hidden"
      >
        <Header />
        <div className="absolute inset-0 bg-black/30"></div>
        <div className="relative z-10 text-center">
          <div className="flex items-center justify-center space-x-4">
            <div className="w-6 h-6 border-2 border-gray-600 border-t-white rounded-full animate-spin"></div>
            <div className="text-white text-sm">Loading movies...</div>
          </div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div 
        className="min-h-screen bg-black flex flex-col items-center justify-center p-4 relative overflow-hidden"
      >
        <Header />
        <div className="absolute inset-0 bg-black/30"></div>
        <div className="relative z-10 text-center">
          <div className="bg-red-900/80 border border-red-600 rounded-lg p-6 mb-6 max-w-md mx-auto">
            <div className="text-red-200 text-lg font-semibold mb-2">Error Loading Movies</div>
            <div className="text-red-300 text-sm">{error}</div>
          </div>
          <Button onClick={handleBack} className="bg-red-600 hover:bg-red-700 text-white">
            Go Back
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div 
      className="min-h-screen bg-black flex flex-col p-4 relative overflow-hidden"
    >
      <Header />
      <div className="absolute inset-0 bg-black/30"></div>
      
      <div className="relative z-10 pt-20">
        <div className="max-w-7xl mx-auto">
          {/* Header Section */}
          <div className="flex items-center justify-between mb-8 mt-10">
            <div>
              <h1 className="text-4xl font-bold text-white mb-2">
                {searchQuery 
                  ? `Search Results for "${searchQuery}"` 
                  : type 
                    ? `${type}` 
                    : 'Movies'
                }
              </h1>
              <p className="text-gray-300">
                {Array.isArray(movies) ? movies.length : 0} movies found
              </p>
            </div>
            <Button 
              onClick={handleBack}
              variant="outline"
              className="bg-zinc-800 border-zinc-700 text-white hover:bg-zinc-700"
            >
              ← Back to Home
            </Button>
          </div>

          {/* Movies Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
            {Array.isArray(movies) && movies.map((movie, index) => (
              <Card 
                key={movie.id || index}
                className="bg-zinc-900/80  hover:bg-zinc-800/80 transition-all duration-200 transform hover:scale-102 cursor-pointer p-0"
              >
                <div className="aspect-[2/3] relative overflow-hidden rounded-t-lg bg-zinc-900">
                  <img
                    src={movie.poster || '/images/noimg.png'}
                    alt={movie.title || 'Movie Poster'}
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      (e.target as HTMLImageElement).src = '/images/noimg.png';
                    }}
                  />
                </div>
                <div className="px-4 py-1 -mt-2">
                  <h3 className="text-white font-semibold text-sm mb-2 line-clamp-2">
                    {movie.title || 'Untitled'}
                  </h3>
                  <div className="flex items-center justify-between text-xs text-gray-400 mb-4">
                    <span>{movie.year || (movie.release_date ? new Date(movie.release_date).getFullYear() : 'N/A')}</span>
                    <span className="flex items-center">
                      ⭐ {movie.imdbRating ? movie.imdbRating.toFixed(1) : 'N/A'}
                    </span>
                  </div>
                </div>
              </Card>
            ))}
          </div>

          {(!Array.isArray(movies) || movies.length === 0) && (
            <div className="text-center py-12">
              <div className="text-white text-xl">No movies found for this category.</div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ResultsPage;
