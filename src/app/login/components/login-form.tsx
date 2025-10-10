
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
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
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
        description: 'Please enter both email/phone and password.',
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
      router.push('/dashboard') // Redirect to dashboard
    } catch (error: any) {
      console.error('Login error:', error)
      let errorMessage = 'An unexpected error occurred. Please try again.'
      if (error.code === 'auth/user-not-found' || error.code === 'auth/wrong-password' || error.code === 'auth/invalid-credential') {
        errorMessage = 'Invalid credentials. Please check your email and password.'
      } else if (error.code === 'auth/invalid-email') {
        errorMessage = 'Please enter a valid email address.'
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
    <div className="w-full max-w-md px-4">
      <Card className="w-full bg-background border-none shadow-lg rounded-2xl p-4">
        <CardHeader className="text-center">
          <div className="mx-auto mb-4">
            <Image src="/bank.svg" alt="GEMBank Logo" width={80} height={80} />
          </div>
          <CardTitle className="text-2xl font-bold text-foreground">
            Welcome to GEMBank
          </CardTitle>
          <CardDescription className="text-muted-foreground">
            Login to your account
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleLogin}>
            <div className="grid gap-6">
              <div className="grid gap-2">
                <Label htmlFor="email">Email or Mobile Number</Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="Enter your email or mobile number"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  disabled={isLoading}
                />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="password">Password</Label>
                <Input
                  id="password"
                  type="password"
                  placeholder="Password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  disabled={isLoading}
                />
              </div>
              <Button
                type="submit"
                className="w-full bg-primary text-primary-foreground rounded-full text-lg py-6"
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
            </div>
          </form>
        </CardContent>
      </Card>
      <footer className="absolute bottom-4 left-1/2 -translate-x-1/2 text-center text-xs text-muted-foreground">
        Developed by priyal rajput
      </footer>
    </div>
  )
}
