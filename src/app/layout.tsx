// src/app/layout.tsx
import './globals.css';
import { ReactNode } from 'react';

export const metadata = {
  title: 'GEMBank',
  description: 'Smart Banking Platform',
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>
        <header className="p-4 bg-blue-600 text-white font-semibold">
          GEMBank Dashboard
        </header>
        <main className="p-6">{children}</main>
        <footer className="p-4 text-center text-gray-500">
          © {new Date().getFullYear()} GEMBank. All rights reserved.
        </footer>
      </body>
    </html>
  );
}