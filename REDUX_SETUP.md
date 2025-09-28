# Redux Toolkit & RTK Query Setup

This project has been configured with Redux Toolkit and RTK Query for state management and API calls.

## What's Included

### 1. Redux Store Configuration
- **File**: `src/lib/store.ts`
- Configured with RTK Query middleware
- Includes listener setup for automatic refetching

### 2. API Slice
- **File**: `src/lib/api/apiSlice.ts`
- Example API slice with CRUD operations
- Configured with base URL `/api/`
- Includes tag-based cache invalidation

### 3. TypeScript Hooks
- **File**: `src/lib/hooks.ts`
- Typed `useAppDispatch` and `useAppSelector` hooks
- Provides full TypeScript support

### 4. Redux Provider
- **File**: `src/components/providers.tsx`
- Client-side Redux provider for Next.js App Router
- Wrapped around the app in `layout.tsx`

## Usage Examples

### Using RTK Query Hooks

```tsx
import { useGetUsersQuery, useCreateUserMutation } from '@/lib/api/apiSlice'

function MyComponent() {
  const { data, error, isLoading } = useGetUsersQuery()
  const [createUser, { isLoading: isCreating }] = useCreateUserMutation()

  const handleCreate = async () => {
    try {
      await createUser({ name: 'John', email: 'john@example.com' }).unwrap()
    } catch (error) {
      console.error('Failed to create user:', error)
    }
  }

  if (isLoading) return <div>Loading...</div>
  if (error) return <div>Error occurred</div>

  return (
    <div>
      {data?.map(user => <div key={user.id}>{user.name}</div>)}
      <button onClick={handleCreate} disabled={isCreating}>
        Create User
      </button>
    </div>
  )
}
```

### Using Redux State

```tsx
import { useAppSelector, useAppDispatch } from '@/lib/hooks'

function MyComponent() {
  const dispatch = useAppDispatch()
  const apiState = useAppSelector((state) => state.api)
  
  // Your component logic here
}
```

## Configuration

### Base URL
Update the `baseUrl` in `src/lib/api/apiSlice.ts` to match your API endpoint:

```typescript
baseQuery: fetchBaseQuery({
  baseUrl: 'https://your-api.com/api/', // Change this
}),
```

### Adding New Endpoints
Add new endpoints to the `apiSlice.ts` file:

```typescript
endpoints: (builder) => ({
  // Existing endpoints...
  getMovies: builder.query({
    query: () => 'movies',
    providesTags: ['Movie'],
  }),
  createMovie: builder.mutation({
    query: (newMovie) => ({
      url: 'movies',
      method: 'POST',
      body: newMovie,
    }),
    invalidatesTags: ['Movie'],
  }),
}),
```

### Cache Tags
Update the `tagTypes` array to include your entity types:

```typescript
tagTypes: ['User', 'Movie', 'Show', 'Genre'], // Add your types
```

## Features

- ✅ **Automatic Caching**: RTK Query automatically caches API responses
- ✅ **Background Refetching**: Automatically refetches data when needed
- ✅ **Optimistic Updates**: Support for optimistic UI updates
- ✅ **TypeScript Support**: Full type safety throughout
- ✅ **DevTools Integration**: Works with Redux DevTools
- ✅ **Next.js Compatible**: Works with Next.js App Router

## Next Steps

1. Update the base URL in `apiSlice.ts` to match your API
2. Replace example endpoints with your actual API endpoints
3. Add your entity types to the `tagTypes` array
4. Start using the hooks in your components!

## Example Component

Check out `src/components/example-api-usage.tsx` for a complete example of how to use RTK Query in your components.
