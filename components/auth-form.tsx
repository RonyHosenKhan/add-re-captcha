'use client'

import { useState, useRef } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import ReCAPTCHA from 'react-google-recaptcha'
import { authClient } from '@/lib/auth-client'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Card } from '@/components/ui/card'

export function AuthForm({ mode }: { mode: 'sign-in' | 'sign-up' }) {
  const router = useRouter()
  const recaptchaRef = useRef<ReCAPTCHA>(null)
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)

  const isSignUp = mode === 'sign-up'

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError(null)
    setLoading(true)

    try {
      // Get reCAPTCHA token for sign-up (v2 Checkbox)
      let recaptchaToken = undefined
      if (isSignUp && recaptchaRef.current) {
        recaptchaToken = recaptchaRef.current.getValue()
        
        // For production, require reCAPTCHA verification
        const isProduction = process.env.NODE_ENV === 'production' || process.env.VERCEL_ENV === 'production'
        
        if (!recaptchaToken && isProduction) {
          setError('Please complete the reCAPTCHA verification')
          setLoading(false)
          return
        }
        
        // For development, log if reCAPTCHA token is missing
        if (!recaptchaToken) {
          console.log('[v0] Development mode: reCAPTCHA not verified (likely domain issue on localhost)')
        }
      }

      const { error } = isSignUp
        ? await authClient.signUp.email({ 
            email, 
            password, 
            name,
            ...(recaptchaToken && { recaptchaToken })
          })
        : await authClient.signIn.email({ email, password })

      setLoading(false)

      if (error) {
        setError(error.message ?? 'Something went wrong')
        // Reset reCAPTCHA on error for sign-up
        if (isSignUp && recaptchaRef.current) {
          recaptchaRef.current.reset()
        }
        return
      }

      router.push('/')
      router.refresh()
    } catch (err) {
      setLoading(false)
      setError('An error occurred. Please try again.')
      // Reset reCAPTCHA on error for sign-up
      if (isSignUp && recaptchaRef.current) {
        recaptchaRef.current.reset()
      }
    }
  }

  return (
    <main className="min-h-svh bg-background flex items-center justify-center px-4">
      <Card className="w-full max-w-sm p-6">
        <div className="mb-6">
          <h1 className="text-2xl font-semibold tracking-tight text-foreground">
            {isSignUp ? 'Create an account' : 'Welcome back'}
          </h1>
          <p className="text-sm text-muted-foreground mt-1">
            {isSignUp
              ? 'Sign up to get started'
              : 'Sign in to your account to continue'}
          </p>
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          {isSignUp && (
            <div className="flex flex-col gap-2">
              <Label htmlFor="name">Name</Label>
              <Input
                id="name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
                autoComplete="name"
              />
            </div>
          )}
          <div className="flex flex-col gap-2">
            <Label htmlFor="email">Email</Label>
            <Input
              id="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              autoComplete="email"
            />
          </div>
          <div className="flex flex-col gap-2">
            <Label htmlFor="password">Password</Label>
            <Input
              id="password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              minLength={8}
              autoComplete={isSignUp ? 'new-password' : 'current-password'}
            />
          </div>

          {error && (
            <p className="text-sm text-destructive" role="alert">
              {error}
            </p>
          )}

          {isSignUp && (
            <div className="flex justify-center">
              <ReCAPTCHA
                ref={recaptchaRef}
                sitekey={process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY || ''}
              />
            </div>
          )}

          <Button type="submit" disabled={loading} className="w-full">
            {loading
              ? 'Please wait...'
              : isSignUp
                ? 'Create account'
                : 'Sign in'}
          </Button>
        </form>

        <p className="text-sm text-muted-foreground text-center mt-6">
          {isSignUp ? 'Already have an account? ' : "Don't have an account? "}
          <Link
            href={isSignUp ? '/sign-in' : '/sign-up'}
            className="text-foreground font-medium underline-offset-4 hover:underline"
          >
            {isSignUp ? 'Sign in' : 'Sign up'}
          </Link>
        </p>
      </Card>
    </main>
  )
}
