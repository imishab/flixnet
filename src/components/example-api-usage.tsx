'use client'

import { useRegisterMutation, useLoginMutation } from '@/lib/api/apiSlice'
import { useAppSelector } from '@/lib/hooks'

export function ExampleApiUsage() {
  // Using RTK Query hooks that are actually available
  const [register, { isLoading: isRegistering }] = useRegisterMutation()
  const [login, { isLoading: isLoggingIn }] = useLoginMutation()

  // Using Redux state
  const apiState = useAppSelector((state) => state.api)

  const handleRegisterUser = async () => {
    try {
      await register({
        name: 'John Doe',
        email: 'john@example.com',
        password: 'password123',
      }).unwrap()
      console.log('User registered successfully!')
    } catch (error) {
      console.error('Failed to register user:', error)
    }
  }

  const handleLoginUser = async () => {
    try {
      await login({
        email: 'john@example.com',
        password: 'password123',
      }).unwrap()
      console.log('User logged in successfully!')
    } catch (error) {
      console.error('Failed to login user:', error)
    }
  }

  return (
    <div className="p-4">
      <h2 className="text-xl font-bold mb-4">RTK Query Example</h2>
      
      <div className="mb-4 space-y-2">
        <button
          onClick={handleRegisterUser}
          disabled={isRegistering}
          className="block px-4 py-2 bg-green-500 text-white rounded hover:bg-green-600 disabled:opacity-50"
        >
          {isRegistering ? 'Registering...' : 'Register User'}
        </button>

        <button
          onClick={handleLoginUser}
          disabled={isLoggingIn}
          className="block px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 disabled:opacity-50"
        >
          {isLoggingIn ? 'Logging in...' : 'Login User'}
        </button>
      </div>

      <div className="mt-4 p-2 bg-gray-100 rounded">
        <h4 className="font-semibold">API State:</h4>
        <pre className="text-xs overflow-auto">
          {JSON.stringify(apiState, null, 2)}
        </pre>
      </div>
    </div>
  )
}
