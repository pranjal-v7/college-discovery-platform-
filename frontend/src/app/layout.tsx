import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import Navbar from '@/components/Navbar';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-sans'
});

export const metadata: Metadata = {
  title: 'CampusSphere | College Discovery Platform',
  description: 'Discover and save top-tier universities, detailed placement statistics, and programs of interest.'
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} h-full antialiased`}>
      <body className="font-sans min-h-full flex flex-col bg-[#030712] text-gray-100">
        <Navbar />
        <main className="flex-1 w-full max-w-7xl mx-auto px-4 md:px-6 py-8">
          {children}
        </main>
        <footer className="w-full border-t border-white/5 py-6 mt-12 bg-black/30">
          <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-xs text-gray-500">
              © {new Date().getFullYear()} CampusSphere Inc. All rights reserved.
            </p>
            <div className="flex gap-6 text-xs text-gray-400">
              <a href="#" className="hover:text-indigo-400 transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-indigo-400 transition-colors">Terms of Service</a>
              <a href="#" className="hover:text-indigo-400 transition-colors">Contact Support</a>
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}
