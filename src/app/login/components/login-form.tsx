import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import Image from 'next/image';
import Link from 'next/link';

export default function LoginForm() {
  return (
    <div className="w-full max-w-md space-y-6 rounded-lg bg-white p-8 shadow-lg dark:bg-gray-800">
      <div className="text-center">
        <Image
          src="/bank.svg"
          alt="GEMBank Logo"
          width={64}
          height={64}
          className="mx-auto mb-4"
        />
        <h1 className="text-3xl font-bold tracking-tighter">Welcome to GEMBank</h1>
        <p className="text-gray-500 dark:text-gray-400">Login to your account</p>
      </div>
      <form className="space-y-4">
        <div className="space-y-2">
          <label htmlFor="email">Email or Mobile Number</label>
          <Input id="email" placeholder="Enter your email or mobile number" />
        </div>
        <div className="space-y-2">
          <label htmlFor="password">Password</label>
          <Input id="password" type="password" />
        </div>
        <Button className="w-full bg-gradient-to-r from-yellow-400 to-amber-500 text-white">Login</Button>
      </form>
      <div className="flex items-center justify-between text-sm">
        <Link href="/forgot-password"
          className="font-medium text-yellow-500 hover:underline dark:text-yellow-400"
        >
          Forgot Password?
        </Link>
        <Link href="/signup"
          className="font-medium text-yellow-500 hover:underline dark:text-yellow-400"
        >
          New User? Sign Up
        </Link>
      </div>
      <p className="text-center text-xs text-gray-500 dark:text-gray-400">Developed by priyal rajput</p>
    </div>
  );
}
