'use client'

import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import Link from "next/link"
import { useLoginMutation } from "@/lib/api/apiSlice"
import { useState } from "react"
import { useRouter } from "next/navigation"
import { useAppDispatch } from "@/lib/hooks"
import { loginSuccess } from "@/lib/slices/authSlice"

export function LoginForm({
  className,
  ...props
}: React.ComponentProps<"form">) {
  const [login, { isLoading, error }] = useLoginMutation()
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  })
  const [formError, setFormError] = useState('')
  const router = useRouter()
  const dispatch = useAppDispatch()

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { id, value } = e.target
    setFormData(prev => ({
      ...prev,
      [id]: value
    }))
    if (formError) setFormError('')
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setFormError('')
    if (!formData.email || !formData.password) {
      setFormError('Please fill in all fields')
      return
    }
    try {
      const result = await login(formData).unwrap()
      console.log('Login successful:', result)
      
      // Store user data in Redux store
      if (result.user) {
        dispatch(loginSuccess({
          user: {
            id: result.user.id || result.user._id || '',
            name: result.user.name || result.user.username || 'User',
            email: result.user.email || formData.email
          },
          token: result.token || result.accessToken || ''
        }))
      }
      
      router.push('/')
    } catch (error: unknown) {
      console.error('Login failed:', error)
      
      let errorMessage = 'Login failed. Please try again.'
      
      if (error && typeof error === 'object') {
        // Handle RTK Query error structure
        if ('data' in error) {
          const errorData = error as { data?: { message?: string; error?: string } }
          errorMessage = errorData.data?.message || errorData.data?.error || errorMessage
        }
        // Handle network or other errors
        else if ('message' in error) {
          errorMessage = (error as { message: string }).message
        }
        // Handle status-based errors
        else if ('status' in error) {
          const statusError = error as { status: number; data?: { message?: string } }
          if (statusError.status === 401) {
            errorMessage = 'Invalid email or password'
          } else if (statusError.status === 500) {
            errorMessage = 'Server error. Please try again later'
          } else if (statusError.data?.message) {
            errorMessage = statusError.data.message
          }
        }
      }
      
      setFormError(errorMessage)
    }
  }

  return (
    <form className={cn("flex flex-col gap-6", className)} onSubmit={handleSubmit} {...props}>
      <div className="flex flex-col items-center gap-2 text-center">
        <h1 className="text-2xl font-bold">Login to your account</h1>
        <p className="text-muted-foreground text-sm text-balance">
          Enter your email below to login to your account
        </p>
      </div>
      
     

      <div className="grid gap-6">
        <div className="grid gap-3">
          <Label htmlFor="email">Email</Label>
          <Input 
            id="email" 
            type="email" 
            placeholder="net@flixer.com" 
            value={formData.email}
            onChange={handleInputChange}
            required 
          />
        </div>
        <div className="grid gap-3">
          <div className="flex items-center">
            <Label htmlFor="password">Password</Label>
          </div>
          <Input 
            id="password" 
            type="password" 
            placeholder="******" 
            value={formData.password}
            onChange={handleInputChange}
            required 
          />
        </div>
      {/* Error Messages */}
      {(error || formError) && (
        <div className="text-sm text-red-600 ">
          {formError}
        </div>
      )}
        <Button type="submit" className="w-full" disabled={isLoading}>
          {isLoading ? 'Logging in...' : 'Login'}
        </Button>
        <div className="after:border-border relative text-center text-sm after:absolute after:inset-0 after:top-1/2 after:z-0 after:flex after:items-center after:border-t">
          <span className="bg-background text-muted-foreground relative z-10 px-2">
            Or continue with
          </span>
        </div>
      </div>
      
      <div className="text-center text-sm">
        Don&apos;t have an account?{" "}
        <Link href="/register" className="underline underline-offset-4">
          Sign up
        </Link>
      </div>
    </form>
  )
}
