'use client';

import React, { useEffect, useState, use } from 'react';
import { useRouter } from 'next/navigation';
import api from '@/lib/api';
import { College } from '@/types';
import { 
  MapPin, IndianRupee, Star, Bookmark, BookmarkCheck, ArrowLeft, 
  TrendingUp, Award, Building, BookOpen, RefreshCw, Loader2 
} from 'lucide-react';

interface CollegeDetailPageProps {
  params: Promise<{ id: string }>;
}

export default function CollegeDetailPage({ params }: CollegeDetailPageProps) {
  const router = useRouter();
  
  // Unwrap params using React.use()
  const { id: collegeId } = use(params);

  // State
  const [college, setCollege] = useState<College | null>(null);
  const [isSaved, setIsSaved] = useState(false);
  const [loading, setLoading] = useState(true);
  const [saveLoading, setSaveLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<'overview' | 'courses' | 'placements'>('overview');
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  // Fetch college data
  useEffect(() => {
    const checkAuthAndFetch = async () => {
      setLoading(true);
      setError(null);
      
      const token = typeof window !== 'undefined' ? localStorage.getItem('token') : null;
      const logged = !!token;
      setIsLoggedIn(logged);

      try {
        // Fetch college details
        const detailsRes = await api.get(`/colleges/${collegeId}`);
        setCollege(detailsRes.data);

        // If logged in, check if college is bookmarked
        if (logged) {
          const savedRes = await api.get('/colleges/saved');
          const savedColleges: College[] = savedRes.data.colleges || [];
          setIsSaved(savedColleges.some((item) => item.id === collegeId));
        }
      } catch (err: any) {
        console.error('Fetch college details error:', err);
        setError(
          err.response?.data?.error || 
          'Failed to load college details. Make sure your server is online.'
        );
      } finally {
        setLoading(false);
      }
    };

    checkAuthAndFetch();
  }, [collegeId]);

  // Handle Save / Unsave
  const handleSaveToggle = async () => {
    if (!isLoggedIn) {
      router.push('/login');
      return;
    }

    setSaveLoading(true);
    try {
      if (isSaved) {
        // Unsave endpoint
        await api.delete(`/colleges/${collegeId}/unsave`);
        setIsSaved(false);
      } else {
        // Save endpoint
        await api.post(`/colleges/${collegeId}/save`);
        setIsSaved(true);
      }
    } catch (err: any) {
      alert(err.response?.data?.error || 'Failed to update bookmark.');
    } finally {
      setSaveLoading(false);
    }
  };

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0
    }).format(value);
  };

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[400px] gap-3">
        <Loader2 className="h-8 w-8 text-indigo-500 animate-spin" />
        <p className="text-xs text-gray-400">Loading university parameters...</p>
      </div>
    );
  }

  if (error || !college) {
    return (
      <div className="max-w-xl mx-auto my-12 text-center flex flex-col items-center gap-4">
        <span className="text-4xl text-gray-600 select-none">⚠️</span>
        <h3 className="text-lg font-bold text-white">Could not load details</h3>
        <p className="text-xs text-gray-400 leading-relaxed">{error || 'College not found.'}</p>
        <button 
          onClick={() => router.push('/colleges')}
          className="flex items-center gap-1 bg-white/5 hover:bg-white/10 text-white border border-white/10 px-4 py-2 rounded-lg text-xs font-semibold transition-all cursor-pointer"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Directory
        </button>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-8 max-w-4xl mx-auto animate-fade-in">
      
      {/* Back Link */}
      <button 
        onClick={() => router.push('/colleges')}
        className="flex items-center gap-1.5 text-xs text-gray-400 hover:text-white transition-colors cursor-pointer w-fit"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to Directory
      </button>

      {/* College Banner Header */}
      <div className="relative glass p-6 md:p-8 rounded-3xl border border-white/10 flex flex-col md:flex-row justify-between items-start md:items-center gap-6 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-indigo-500/5 via-purple-500/5 to-transparent pointer-events-none" />
        
        <div className="flex flex-col gap-3.5 z-10">
          <div className="flex items-center gap-3">
            <span className="flex items-center gap-1 bg-black/40 backdrop-blur-sm border border-white/10 text-white font-bold text-xs px-2.5 py-0.5 rounded-full">
              <Star className="h-3.5 w-3.5 text-amber-400 fill-amber-400" />
              {college.rating.toFixed(1)}
            </span>
            <span className="text-xxs uppercase tracking-wider text-indigo-300 font-semibold bg-indigo-500/10 px-2 py-0.5 rounded border border-indigo-500/20">
              National University
            </span>
          </div>

          <h1 className="text-xl md:text-3xl font-black text-white leading-tight">
            {college.name}
          </h1>

          <div className="flex items-center gap-1.5 text-gray-400 text-xs md:text-sm">
            <MapPin className="h-4 w-4 text-indigo-400/80" />
            <span>{college.location}</span>
          </div>
        </div>

        {/* Save / Bookmark Button */}
        <button
          onClick={handleSaveToggle}
          disabled={saveLoading}
          className={`flex items-center gap-2 text-xs md:text-sm font-semibold px-5 py-3 rounded-xl shadow-lg border transition-all hover:scale-102 cursor-pointer z-10 ${
            isSaved
              ? 'bg-amber-500/10 hover:bg-amber-500/25 border-amber-500/35 text-amber-400'
              : 'bg-indigo-600 hover:bg-indigo-500 border-indigo-500 text-white shadow-indigo-600/10'
          }`}
        >
          {saveLoading ? (
            <Loader2 className="h-4 w-4 animate-spin" />
          ) : isSaved ? (
            <BookmarkCheck className="h-4 w-4 fill-amber-400" />
          ) : (
            <Bookmark className="h-4 w-4" />
          )}
          <span>
            {saveLoading 
              ? 'Processing...' 
              : isSaved 
                ? 'Saved to Profile' 
                : 'Bookmark College'
            }
          </span>
        </button>
      </div>

      {/* Tabs navigation */}
      <div className="flex border-b border-white/5 gap-2 md:gap-4 overflow-x-auto">
        {(['overview', 'courses', 'placements'] as const).map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`py-3 px-4 text-xs md:text-sm font-bold border-b-2 capitalize transition-all cursor-pointer whitespace-nowrap ${
              activeTab === tab
                ? 'border-indigo-500 text-white'
                : 'border-transparent text-gray-400 hover:text-white'
            }`}
          >
            {tab === 'placements' ? 'Placement Stats' : tab}
          </button>
        ))}
      </div>

      {/* Tab Panels */}
      <div className="glass p-6 md:p-8 rounded-3xl border border-white/5 bg-slate-950/20">
        
        {/* Overview Tab */}
        {activeTab === 'overview' && (
          <div className="flex flex-col gap-6">
            <div>
              <h3 className="text-md font-bold text-white mb-2.5 flex items-center gap-2">
                <Building className="h-4 w-4 text-indigo-400" />
                About the Institution
              </h3>
              <p className="text-gray-300 text-xs md:text-sm leading-relaxed">
                {college.overview}
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-4 pt-6 border-t border-white/5">
              <div className="bg-slate-900/40 p-4 rounded-xl border border-white/5">
                <span className="text-[10px] text-gray-400 uppercase tracking-wider block">Rating Standard</span>
                <span className="text-md font-extrabold text-white mt-1 block flex items-center gap-1">
                  <Star className="h-4 w-4 text-amber-400 fill-amber-400" />
                  {college.rating.toFixed(1)} / 5.0
                </span>
              </div>
              <div className="bg-slate-900/40 p-4 rounded-xl border border-white/5">
                <span className="text-[10px] text-gray-400 uppercase tracking-wider block">Average Placement Package</span>
                <span className="text-md font-extrabold text-emerald-400 mt-1 block">
                  ₹{(college.placementStats.averagePackage / 100000).toFixed(1)} LPA
                </span>
              </div>
              <div className="bg-slate-900/40 p-4 rounded-xl border border-white/5">
                <span className="text-[10px] text-gray-400 uppercase tracking-wider block">Annual Tuition Fees</span>
                <span className="text-md font-extrabold text-white mt-1 block flex items-center gap-0.5">
                  <IndianRupee className="h-3.5 w-3.5 text-indigo-300" />
                  {formatCurrency(college.fees)}
                </span>
              </div>
            </div>
          </div>
        )}

        {/* Courses Offered Tab */}
        {activeTab === 'courses' && (
          <div className="flex flex-col gap-4">
            <h3 className="text-md font-bold text-white mb-2 flex items-center gap-2">
              <BookOpen className="h-4 w-4 text-indigo-400" />
              Available Academic Programs
            </h3>
            <p className="text-gray-400 text-xs leading-relaxed mb-2">
              The institution offers the following programs of study at the undergraduate level:
            </p>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {college.courses.map((course, idx) => (
                <div 
                  key={idx} 
                  className="bg-slate-900/50 hover:bg-slate-900/80 border border-white/5 hover:border-white/10 px-4 py-3 rounded-xl text-xs font-semibold text-gray-200 transition-colors flex items-center gap-2"
                >
                  <span className="h-1.5 w-1.5 bg-indigo-500 rounded-full shrink-0" />
                  <span>{course}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Placement Stats Tab */}
        {activeTab === 'placements' && (
          <div className="flex flex-col gap-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              
              <div className="glass p-5 rounded-2xl border border-white/5 flex items-center gap-4">
                <div className="p-3 bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 rounded-xl">
                  <TrendingUp className="h-6 w-6" />
                </div>
                <div>
                  <span className="text-[10px] text-gray-400 uppercase tracking-wider block">Average Package</span>
                  <span className="text-md font-bold text-white">{formatCurrency(college.placementStats.averagePackage)}</span>
                </div>
              </div>

              <div className="glass p-5 rounded-2xl border border-white/5 flex items-center gap-4">
                <div className="p-3 bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 rounded-xl">
                  <Award className="h-6 w-6" />
                </div>
                <div>
                  <span className="text-[10px] text-gray-400 uppercase tracking-wider block">Highest Package</span>
                  <span className="text-md font-bold text-indigo-300">{formatCurrency(college.placementStats.highestPackage)}</span>
                </div>
              </div>

              <div className="glass p-5 rounded-2xl border border-white/5 flex items-center gap-4">
                <div className="p-3 bg-amber-500/10 border border-amber-500/20 text-amber-400 rounded-xl">
                  <Star className="h-6 w-6" />
                </div>
                <div>
                  <span className="text-[10px] text-gray-400 uppercase tracking-wider block">Placement Rate</span>
                  <span className="text-md font-bold text-white">{college.placementStats.placementPercentage}% Placement</span>
                </div>
              </div>

            </div>

            {/* Top Recruiters Section */}
            <div className="pt-4 border-t border-white/5">
              <h4 className="text-xs font-bold text-gray-300 uppercase tracking-wider mb-4 flex items-center gap-1.5">
                Top Hiring Organizations
              </h4>
              <div className="flex flex-wrap gap-2.5">
                {college.placementStats.topRecruiters?.map((recruiter, idx) => (
                  <span 
                    key={idx} 
                    className="bg-slate-900 border border-white/10 hover:border-indigo-500/30 text-gray-300 text-xs px-3.5 py-1.5 rounded-xl font-medium transition-all"
                  >
                    {recruiter}
                  </span>
                ))}
              </div>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
