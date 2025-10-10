'use client';

import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useToast } from '@/hooks/use-toast';
import Image from 'next/image';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useState } from 'react';

export default function ForgotPasswordForm() {
  const [identifier, setIdentifier] = useState('');
  const router = useRouter();
  const { toast } = useToast();

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    console.log('Sending OTP to:', identifier);

    // TODO: Replace with actual API call
    toast({
      title: 'OTP Sent',
      description: `An OTP has been sent to ${identifier}.`,
    });

    // Redirect to the verify-otp page after showing the toast
    router.push('/verify-otp');
  };

  return (
    <div className="w-full max-w-md space-y-6 rounded-lg bg-white p-8 shadow-lg dark:bg-gray-800">
      <div className="text-center">
        <Image
          src="/bank.svg"
          alt="GEMBank Logo"
          width={48}
          height={48}
          className="mx-auto mb-4"
        />
        <h1 className="text-3xl font-bold tracking-tighter">Forgot Password</h1>
        <p className="text-gray-500 dark:text-gray-400">
          Enter your email or phone number to receive an OTP.
        </p>
      </div>
      <form className="space-y-4" onSubmit={handleSubmit}>
        <div className="space-y-2">
          <label htmlFor="email">Email or Phone Number</label>
          <Input
            id="email"
            placeholder="e.g., user@example.com or +919876543210"
            value={identifier}
            onChange={(e) => setIdentifier(e.target.value)}
            required
          />
        </div>
        <Button
          type="submit"
          className="w-full bg-gradient-to-r from-yellow-400 to-amber-500 text-white"
        >
          Send OTP
        </Button>
      </form>
      <div className="text-center">
        <Link
          href="/login"
          className="font-medium text-yellow-500 hover:underline dark:text-yellow-400"
        >
          Back to Login
        </Link>
      </div>
      <p className="text-center text-xs text-gray-500 dark:text-gray-400">
        Developed by priyal rajput
      </p>
    </div>
  );
}
