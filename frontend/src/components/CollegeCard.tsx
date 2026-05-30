import React from 'react';
import Link from 'next/link';
import { MapPin, IndianRupee, Star, ArrowUpRight } from 'lucide-react';
import { College } from '@/types';

interface CollegeCardProps {
  college: College;
}

export default function CollegeCard({ college }: CollegeCardProps) {
  // Format fees
  const formattedFees = new Intl.NumberFormat('en-IN', {
    maximumFractionDigits: 0
  }).format(college.fees);

  // Format packages (e.g., 21.8L)
  const formatPackage = (value: number) => {
    return (value / 100000).toFixed(1) + 'L';
  };

  return (
    <div className="glass-card flex flex-col h-full rounded-2xl overflow-hidden animate-fade-in">
      {/* Card Header Image / Gradient Block */}
      <div className="relative h-44 bg-gradient-to-br from-slate-900 to-indigo-950 overflow-hidden flex items-center justify-center">
        <div className="absolute inset-0 bg-black/40 z-10" />
        
        {/* Rating Badge */}
        <div className="absolute top-3 right-3 z-20 flex items-center gap-1 bg-black/60 backdrop-blur-md px-2 py-0.5 rounded-full border border-white/10">
          <Star className="h-3 w-3 fill-amber-400 text-amber-400" />
          <span className="text-xs font-semibold text-white">{college.rating.toFixed(1)}</span>
        </div>
        
        {/* Primary course category badge */}
        <div className="absolute bottom-3 left-3 z-20">
          <span className="text-[10px] uppercase tracking-wider text-indigo-300 font-semibold bg-indigo-500/10 px-2 py-0.5 rounded border border-indigo-500/20">
            {college.courses[0] || 'Technical'}
          </span>
        </div>
        
        {/* Stylized Text Graphic */}
        <div className="flex flex-col items-center justify-center text-center p-6 select-none opacity-20">
          <span className="text-3xl font-black text-white uppercase tracking-widest">
            {college.name.split(' ').map(w => w[0]).join('').slice(0, 4)}
          </span>
          <span className="text-[8px] text-white tracking-widest mt-1 uppercase">CAMPUS SPHERE</span>
        </div>
      </div>

      {/* Card Body */}
      <div className="p-5 flex-1 flex flex-col">
        <h3 className="text-md font-bold text-white line-clamp-1 hover:text-indigo-400 transition-colors">
          <Link href={`/colleges/${college.id}`}>
            {college.name}
          </Link>
        </h3>
        
        <div className="flex items-center gap-1 text-gray-400 text-xs mt-1.5">
          <MapPin className="h-3 w-3 text-indigo-400/80" />
          <span className="truncate">{college.location}</span>
        </div>

        <p className="text-gray-300 text-xs mt-3 line-clamp-2 leading-relaxed flex-1">
          {college.overview}
        </p>

        {/* Fees and Placement Stats Grid */}
        <div className="mt-4 pt-4 border-t border-white/5 grid grid-cols-2 gap-4">
          <div>
            <span className="text-[9px] text-gray-400 uppercase tracking-wider block">Avg Placement</span>
            <span className="text-sm font-bold text-emerald-400">₹{formatPackage(college.placementStats.averagePackage)} LPA</span>
          </div>
          <div>
            <span className="text-[9px] text-gray-400 uppercase tracking-wider block">Annual Fees</span>
            <span className="text-sm font-bold text-white flex items-center gap-0.5">
              <IndianRupee className="h-3 w-3 text-indigo-400" />
              {formattedFees}
            </span>
          </div>
        </div>

        {/* Card Footer */}
        <div className="mt-4 pt-3 border-t border-white/5 flex items-center justify-between">
          <div className="flex flex-wrap gap-1 max-w-[70%]">
            {college.courses.slice(1, 3).map((course, index) => (
              <span key={index} className="text-[9px] bg-slate-800/80 text-gray-400 px-2 py-0.5 rounded-full truncate">
                {course}
              </span>
            ))}
          </div>
          
          <Link
            href={`/colleges/${college.id}`}
            className="flex items-center gap-0.5 text-xs text-indigo-400 hover:text-indigo-300 font-semibold transition-all group cursor-pointer"
          >
            <span>Details</span>
            <ArrowUpRight className="h-3.5 w-3.5 transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
          </Link>
        </div>
      </div>
    </div>
  );
}
