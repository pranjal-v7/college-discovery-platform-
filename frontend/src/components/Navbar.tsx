'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { GraduationCap, LogIn, LogOut, UserPlus, Bookmark } from 'lucide-react';
import { User } from '@/types';

export default function Navbar() {
  const [user, setUser] = useState<User | null>(null);
  const router = useRouter();

  const loadUser = () => {
    if (typeof window !== 'undefined') {
      const userStr = localStorage.getItem('user');
      const token = localStorage.getItem('token');
      if (userStr && token) {
        try {
          setUser(JSON.parse(userStr));
        } catch {
          setUser(null);
        }
      } else {
        setUser(null);
      }
    }
  };

  useEffect(() => {
    loadUser();

    // Listen to custom authentication events to keep navbar in sync
    const handleAuthChange = () => loadUser();
    window.addEventListener('auth-login', handleAuthChange);
    window.addEventListener('auth-logout', handleAuthChange);

    return () => {
      window.removeEventListener('auth-login', handleAuthChange);
      window.removeEventListener('auth-logout', handleAuthChange);
    };
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setUser(null);
    window.dispatchEvent(new Event('auth-logout'));
    router.push('/colleges');
  };

  return (
    <nav className="sticky top-0 z-50 glass border-b border-white/5 backdrop-blur-md px-6 py-4">
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        <Link href="/" className="flex items-center gap-2 text-xl font-bold tracking-tight text-white hover:text-indigo-400 transition-colors">
          <GraduationCap className="h-6 w-6 text-indigo-400" />
          <span>Campus<span className="text-indigo-400">Sphere</span></span>
        </Link>

        <div className="flex items-center gap-6">
          <Link href="/colleges" className="text-sm text-gray-300 hover:text-white transition-colors">
            Explore Colleges
          </Link>

          {user ? (
            <div className="flex items-center gap-4">
              <Link
                href="/colleges?savedOnly=true"
                className="flex items-center gap-1.5 text-sm text-amber-400 hover:text-amber-300 bg-amber-500/10 px-3 py-1.5 rounded-full border border-amber-500/20 transition-all hover:scale-105"
              >
                <Bookmark className="h-4 w-4 fill-amber-400" />
                <span>My Saved</span>
              </Link>
              <span className="text-xs text-gray-400 max-w-[120px] truncate hidden md:inline-block">
                {user.email}
              </span>
              <button
                onClick={handleLogout}
                className="flex items-center gap-1.5 text-xs bg-red-500/10 hover:bg-red-500/20 border border-red-500/20 hover:border-red-500/30 text-red-400 hover:text-red-300 px-3 py-1.5 rounded-lg transition-all cursor-pointer"
              >
                <LogOut className="h-3.5 w-3.5" />
                <span>Logout</span>
              </button>
            </div>
          ) : (
            <div className="flex items-center gap-3">
              <Link
                href="/login"
                className="flex items-center gap-1.5 text-sm text-gray-300 hover:text-white px-3 py-1.5 transition-colors"
              >
                <LogIn className="h-4 w-4" />
                <span>Login</span>
              </Link>
              <Link
                href="/register"
                className="flex items-center gap-1.5 text-sm bg-indigo-600 hover:bg-indigo-500 text-white px-4 py-2 rounded-lg font-medium shadow-md shadow-indigo-600/20 transition-all hover:scale-105"
              >
                <UserPlus className="h-4 w-4" />
                <span>Sign Up</span>
              </Link>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
}
