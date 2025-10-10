import React from 'react';
import LoginForm from './components/login-form';

export default function LoginPage() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-gray-50 dark:bg-black">
      <LoginForm />
    </div>
  );
}
