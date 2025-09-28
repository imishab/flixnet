
"use client"
import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import Header from '@/components/header';
import { MovieCategory } from '@/types/movie';
import { useSearchMoviesMutation } from '@/lib/api/apiSlice';

const Home = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const router = useRouter();
  const [searchMovies] = useSearchMoviesMutation();

  const popularMovies: MovieCategory[] = [
    'Popular Movies',
    'Now Playing',
    'Top Rated',
    'Upcoming',
  ];

  const handleCategoryClick = (category: MovieCategory) => {
    router.push(`/results?category=${encodeURIComponent(category)}`);
  };

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      router.push(`/results?query=${encodeURIComponent(searchQuery.trim())}`);
    }
  };

  return (
    <div 
      className="min-h-screen flex flex-col items-center justify-center p-4 relative overflow-hidden"
      style={{
        backgroundImage: 'url(/images/banner.png)',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat',
      }}
    >
      {/* Header */}
      <Header />
      
      {/* Dark overlay for better text readability */}
      <div className="absolute inset-0 bg-black/30"></div>
      
      {/* Main content container */}
      <div className="w-full max-w-4xl mx-auto text-center space-y-8 relative z-10" style={{marginTop:-140}}>
        <div className="max-w-2xl mx-auto mb-4">
          <div className="mb-10">
            <h1 className="text-5xl text-left font-medium  text-white mb-4 ">
              Hey, Welcome Dude 👋
            </h1>
          </div>
          <form onSubmit={handleSearch} className="w-full">
            <Input
              type="text"
              placeholder="Which mood are you looking for...?"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full h-14 px-6 text-lg bg-zinc-900 border-zinc-800 text-white placeholder-zinc-400 rounded-xl focus:border-zinc-600 focus:ring-1 focus:ring-zinc-600 transition-all duration-200"
            />
          </form>
        </div>

        {/* Popular movies buttons grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-2 max-w-2xl mx-auto">
          {/* First row - 4 buttons */}
          {popularMovies.slice(0, 4).map((movie, index) => (
            <Button
              key={`top-${index}`}
              variant="outline"
              onClick={() => handleCategoryClick(movie)}
              className="h-10 bg-zinc-800 border-zinc-700 text-white hover:bg-zinc-700 hover:border-zinc-600 rounded-full font-normal text-sm cursor-pointer transition-all duration-200 transform hover:scale-105"
            >
              {movie}
            </Button>
          ))}
        </div>
      </div>

     
      
    </div>
  );
};

export default Home;