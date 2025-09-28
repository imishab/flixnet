import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react'

export const api = createApi({
  reducerPath: 'api',
  baseQuery: fetchBaseQuery({
    baseUrl: 'http://localhost:3001', 
  }),
  tagTypes: ['User', 'Movie', 'Show'],


  endpoints: (builder) => ({

    register: builder.mutation({
      query: (newUser) => ({
        url: '/auth/register',
        method: 'POST',
        body: newUser,
      }),
      invalidatesTags: ['User'],
    }),

    login: builder.mutation({
      query:(login) => ({
        url:'/auth/login',
        method:'POST',
        body:login,
      }),
      invalidatesTags: ['User'],
    }),

    upcomingMovies: builder.mutation({
      query:() => ({
        url:'/upcoming',
        method:'GET',
      }),
      invalidatesTags: ['Movie'],
    }),

    nowPlayingMovies: builder.mutation({
      query:() => ({
        url:'/now-playing',
        method:'GET',
      }),
      invalidatesTags: ['Movie'],
    }),

    popularMovies: builder.mutation({
      query:() => ({
        url:'/popular',
        method:'GET',
      }),
      invalidatesTags: ['Movie'],
    }),

    topRatedMovies: builder.mutation({
      query:() => ({
        url:'/top-rated',
        method:'GET',
      }),
      invalidatesTags: ['Movie'],
    }),

    searchMovies: builder.mutation({
      query: (query) => ({
        url: `/search-movie?query=${encodeURIComponent(query)}`,
        method: 'GET',
      }),
      invalidatesTags: ['Movie'],
    }),


  }),
})

export const {
  useRegisterMutation,
  useLoginMutation,
  useNowPlayingMoviesMutation,
  usePopularMoviesMutation,
  useTopRatedMoviesMutation,
  useUpcomingMoviesMutation,
  useSearchMoviesMutation
 
} = api
