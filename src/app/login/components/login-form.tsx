'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import Image from 'next/image'
import Link from 'next/link'
import { signInWithEmailAndPassword } from 'firebase/auth'

import { auth } from '@/lib/firebase'
import { useToast } from '@/hooks/use-toast'

import { Button } from '@/components/ui/button'
import {
  Card,
  CardContent,
} from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Loader2 } from 'lucide-react'

export default function LoginForm() {
  const router = useRouter()
  const { toast } = useToast()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [isLoading, setIsLoading] = useState(false)

  const handleLogin = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setIsLoading(true)

    if (!email || !password) {
      toast({
        title: 'Error',
        description: 'Please enter both mobile number and password.',
        variant: 'destructive',
      })
      setIsLoading(false)
      return
    }

    try {
      await signInWithEmailAndPassword(auth, email, password)
      toast({
        title: 'Success',
        description: 'Logged in successfully!',
      })
      router.push('/dashboard') // Redirect to dashboard page
    } catch (error: any) {
      console.error('Login error:', error)
      let errorMessage = 'An unexpected error occurred. Please try again.'
      if (error.code === 'auth/user-not-found' || error.code === 'auth/wrong-password' || error.code === 'auth/invalid-credential') {
        errorMessage = 'Invalid credentials. Please check your mobile number and password.'
      } else if (error.code === 'auth/invalid-email') {
        errorMessage = 'Please enter a valid mobile number.'
      }
      toast({
        title: 'Login Failed',
        description: errorMessage,
        variant: 'destructive',
      })
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="relative w-full max-w-sm px-4">
        <div className="absolute top-4 right-4 text-sm text-muted-foreground">
            EN | बोर | वाजर
        </div>
      <Card className="w-full bg-background border-none shadow-2xl rounded-2xl p-8">
        <div className="flex justify-center mb-6">
          <Image src="/bank.svg" alt="GEMBank Logo" width={100} height={100} />
        </div>
        <h1 className="text-2xl font-bold text-center text-foreground mb-2">Welcome to GEMBank</h1>
        <CardContent>
          <form onSubmit={handleLogin} className="grid gap-6">
            <div className="grid gap-2">
              <Input
                id="mobile"
                type="text"
                placeholder="Mobile Number"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                disabled={isLoading}
                className="rounded-full"
              />
            </div>
            <div className="grid gap-2">
              <Input
                id="password"
                type="password"
                placeholder="Password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                disabled={isLoading}
                className="rounded-full"
              />
            </div>
            <Button
              type="submit"
              className="w-full bg-yellow-400 text-black rounded-full text-lg py-6 hover:bg-yellow-500"
              disabled={isLoading}
            >
              {isLoading ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Please wait
                </>
              ) : (
                'Login'
              )}
            </Button>
            <div className="flex justify-between text-sm mt-2">
              <Link
                href="/forgot-password"
                className="underline text-muted-foreground"
              >
                Forgot Password?
              </Link>
              <Link
                href="/signup"
                className="underline text-muted-foreground"
              >
                New User? Sign Up
              </Link>
            </div>
          </form>
        </CardContent>
      </Card>
      <footer className="text-center text-xs text-muted-foreground mt-4">
        Developed by priyal rajput
      </footer>
    </div>
  )
}
