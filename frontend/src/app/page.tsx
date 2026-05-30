'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import SearchBar from '@/components/SearchBar';
import { Compass, TrendingUp, Bookmark } from 'lucide-react';

export default function Home() {
  const router = useRouter();

  const handleSearch = (query: string) => {
    if (query.trim()) {
      router.push(`/colleges?search=${encodeURIComponent(query)}`);
    } else {
      router.push('/colleges');
    }
  };

  return (
    <div className="flex flex-col gap-16 py-4 animate-fade-in">
      {/* Hero Section */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center pt-4">
        <div className="lg:col-span-7 flex flex-col gap-6">
          <div className="inline-flex items-center gap-1.5 bg-indigo-500/10 text-indigo-300 border border-indigo-500/25 px-3 py-1 rounded-full text-xs font-semibold w-fit">
            <Compass className="h-3.5 w-3.5" />
            <span>Discover the Smart Way</span>
          </div>
          
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-black text-white tracking-tight leading-tight">
            Find the Perfect <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 via-purple-400 to-amber-300">College</span> For Your Future
          </h1>
          
          <p className="text-gray-300 text-sm md:text-base max-w-xl leading-relaxed">
            Search, filter, and compare top-tier universities based on realistic annual fees, courses, locations, and high-fidelity placement statistics.
          </p>

          <div className="w-full max-w-lg mt-2">
            <SearchBar onSearch={handleSearch} placeholder="Search by name, location, or program..." />
          </div>
        </div>

        {/* Hero Image Block */}
        <div className="lg:col-span-5 relative w-full h-[320px] md:h-[400px] rounded-2xl overflow-hidden glass border border-white/10 shadow-2xl shadow-indigo-950/20">
          <Image
            src="/images/hero.png"
            alt="Futuristic University Campus"
            fill
            className="object-cover opacity-90 scale-100 hover:scale-103 transition-transform duration-700"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/25 to-transparent" />
          <div className="absolute bottom-6 left-6 right-6 p-4 glass rounded-xl border border-white/5 bg-black/45 backdrop-blur-md">
            <p className="text-[10px] text-indigo-300 font-semibold uppercase tracking-wider">Featured Campus Design</p>
            <p className="text-xs md:text-sm font-bold text-white mt-1">Smart Campus Sphere Platform</p>
          </div>
        </div>
      </section>

      {/* Stats Counter Section */}
      <section className="grid grid-cols-2 md:grid-cols-4 gap-6 bg-slate-900/30 p-8 rounded-2xl border border-white/5 backdrop-blur-sm">
        <div className="text-center md:border-r border-white/5 last:border-0">
          <p className="text-3xl md:text-4xl font-extrabold text-white">150+</p>
          <p className="text-xs text-gray-400 mt-1 uppercase tracking-wider">Verified Colleges</p>
        </div>
        <div className="text-center md:border-r border-white/5 last:border-0">
          <p className="text-3xl md:text-4xl font-extrabold text-indigo-400">₹21.8L</p>
          <p className="text-xs text-gray-400 mt-1 uppercase tracking-wider">Avg CSE Package</p>
        </div>
        <div className="text-center md:border-r border-white/5 last:border-0">
          <p className="text-3xl md:text-4xl font-extrabold text-amber-400">100%</p>
          <p className="text-xs text-gray-400 mt-1 uppercase tracking-wider">Placement Audits</p>
        </div>
        <div className="text-center">
          <p className="text-3xl md:text-4xl font-extrabold text-white">12k+</p>
          <p className="text-xs text-gray-400 mt-1 uppercase tracking-wider">Active Students</p>
        </div>
      </section>

      {/* Features Overview */}
      <section className="flex flex-col gap-10">
        <div className="text-center flex flex-col gap-2">
          <h2 className="text-2xl md:text-3xl font-extrabold text-white">Why Choose CampusSphere?</h2>
          <p className="text-gray-400 text-xs md:text-sm">A systematic, reliable gateway to analyze placements, fee structures, and campus details.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="glass p-6 rounded-2xl flex flex-col gap-4 border border-white/5">
            <div className="p-3 bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 rounded-xl w-fit">
              <Compass className="h-6 w-6" />
            </div>
            <h3 className="text-lg font-bold text-white">Advanced Search & Filter</h3>
            <p className="text-gray-300 text-xs leading-relaxed">
              Find exactly what you want. Filter colleges based on annual fees limits, geographical locations, and ratings.
            </p>
          </div>

          <div className="glass p-6 rounded-2xl flex flex-col gap-4 border border-white/5">
            <div className="p-3 bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 rounded-xl w-fit">
              <TrendingUp className="h-6 w-6" />
            </div>
            <h3 className="text-lg font-bold text-white">Verified Placement Stats</h3>
            <p className="text-gray-300 text-xs leading-relaxed">
              Compare colleges based on their real placement metrics: average packages, highest package offerings, and top tier recruiters.
            </p>
          </div>

          <div className="glass p-6 rounded-2xl flex flex-col gap-4 border border-white/5">
            <div className="p-3 bg-amber-500/10 border border-amber-500/20 text-amber-400 rounded-xl w-fit">
              <Bookmark className="h-6 w-6" />
            </div>
            <h3 className="text-lg font-bold text-white">Save Favorite Colleges</h3>
            <p className="text-gray-300 text-xs leading-relaxed">
              Save matching profiles to your dashboard. Access saved colleges anytime with secure, protected accounts.
            </p>
          </div>
        </div>
      </section>

      {/* CTA section */}
      <section className="text-center bg-gradient-to-br from-indigo-950/40 via-purple-950/15 to-transparent border border-white/5 p-10 md:p-14 rounded-3xl flex flex-col items-center gap-6">
        <h2 className="text-2xl md:text-4xl font-extrabold text-white max-w-xl">
          Ready to Explore Universities Across India?
        </h2>
        <p className="text-gray-300 text-xs md:text-sm max-w-md leading-relaxed">
          Access course databases, package ratings, fee models and start planning your placements trajectory now.
        </p>
        <Link
          href="/colleges"
          className="bg-indigo-600 hover:bg-indigo-500 text-white font-medium text-sm px-8 py-3 rounded-lg shadow-lg shadow-indigo-600/30 transition-all hover:scale-105 cursor-pointer mt-2"
        >
          Explore All Colleges
        </Link>
      </section>
    </div>
  );
}
