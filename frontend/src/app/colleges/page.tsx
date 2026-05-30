'use client';

import React, { useEffect, useState, useCallback, Suspense } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import api from '@/lib/api';
import CollegeCard from '@/components/CollegeCard';
import SearchBar from '@/components/SearchBar';
import { College, PaginationInfo } from '@/types';
import { SlidersHorizontal, MapPin, IndianRupee, Star, RefreshCw, Bookmark } from 'lucide-react';

function CollegesContent() {
  const searchParams = useSearchParams();
  const router = useRouter();

  // State
  const [colleges, setColleges] = useState<College[]>([]);
  const [pagination, setPagination] = useState<PaginationInfo | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  
  // Available filter options (hardcoded or extracted from static list for MVP)
  const locations = ['All Locations', 'Mumbai, Maharashtra', 'Pilani, Rajasthan', 'New Delhi, Delhi', 'Trichy, Tamil Nadu', 'Vellore, Tamil Nadu', 'Manipal, Karnataka'];

  // Current filters initialized from search parameters
  const querySearch = searchParams.get('search') || '';
  const queryLocation = searchParams.get('location') || 'All Locations';
  const queryMaxFees = searchParams.get('maxFees') || '';
  const queryMinRating = searchParams.get('minRating') || '';
  const queryPage = searchParams.get('page') || '1';
  const querySavedOnly = searchParams.get('savedOnly') === 'true';

  const [isLoggedIn, setIsLoggedIn] = useState(false);

  useEffect(() => {
    if (typeof window !== 'undefined') {
      setIsLoggedIn(!!localStorage.getItem('token'));
    }
    
    const handleAuth = () => {
      setIsLoggedIn(!!localStorage.getItem('token'));
    };
    window.addEventListener('auth-login', handleAuth);
    window.addEventListener('auth-logout', handleAuth);
    return () => {
      window.removeEventListener('auth-login', handleAuth);
      window.removeEventListener('auth-logout', handleAuth);
    };
  }, []);

  // Fetch colleges
  const fetchColleges = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      if (querySavedOnly) {
        // Fetch saved colleges
        const res = await api.get('/colleges/saved');
        setColleges(res.data.colleges || []);
        setPagination({
          total: res.data.colleges?.length || 0,
          page: 1,
          limit: 100,
          pages: 1
        });
      } else {
        // Fetch matching search results
        const params: any = {
          page: Number(queryPage),
          limit: 6
        };

        if (querySearch) params.search = querySearch;
        if (queryLocation !== 'All Locations') params.location = queryLocation;
        if (queryMaxFees) params.maxFees = Number(queryMaxFees);
        if (queryMinRating) params.minRating = Number(queryMinRating);

        const res = await api.get('/colleges', { params });
        setColleges(res.data.colleges || []);
        setPagination(res.data.pagination);
      }
    } catch (err: any) {
      console.error('API Error:', err);
      setError(
        err.response?.data?.error || 
        'Could not fetch colleges from the server. Verify your backend is running.'
      );
    } finally {
      setLoading(false);
    }
  }, [querySearch, queryLocation, queryMaxFees, queryMinRating, queryPage, querySavedOnly]);

  useEffect(() => {
    fetchColleges();
  }, [fetchColleges]);

  // Handle updates to search parameters in URL
  const updateUrlParams = (newParams: Record<string, string | null>) => {
    const current = new URLSearchParams(Array.from(searchParams.entries()));
    
    Object.entries(newParams).forEach(([key, val]) => {
      if (val === null || val === '') {
        current.delete(key);
      } else {
        current.set(key, val);
      }
    });

    // Reset page to 1 when filters modify (except when page itself is updated)
    if (!newParams.hasOwnProperty('page')) {
      current.delete('page');
    }

    router.push(`/colleges?${current.toString()}`);
  };

  const handleResetFilters = () => {
    router.push('/colleges');
  };

  const renderSkeleton = () => (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {[1, 2, 3, 4, 5, 6].map((i) => (
        <div key={i} className="glass border border-white/5 rounded-2xl h-96 animate-pulse p-5 flex flex-col gap-4">
          <div className="h-44 bg-slate-800 rounded-xl w-full" />
          <div className="h-6 bg-slate-800 rounded w-3/4" />
          <div className="h-4 bg-slate-800 rounded w-1/2" />
          <div className="h-10 bg-slate-800 rounded w-full mt-4" />
          <div className="h-10 bg-slate-800 rounded w-full flex-1 mt-2" />
        </div>
      ))}
    </div>
  );

  return (
    <div className="flex flex-col gap-8 animate-fade-in">
      {/* Header section */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-2xl md:text-3xl font-black text-white">
            {querySavedOnly ? 'Your Bookmarked Colleges' : 'Explore Colleges'}
          </h1>
          <p className="text-gray-400 text-xs md:text-sm mt-1">
            {querySavedOnly 
              ? 'Easily review placement packages and courses of saved options.' 
              : 'Apply detailed filters to narrow down the perfect placement match.'
            }
          </p>
        </div>
        
        {querySavedOnly && (
          <button 
            onClick={() => updateUrlParams({ savedOnly: null })}
            className="flex items-center gap-1.5 text-xs text-indigo-400 hover:text-white bg-indigo-500/10 px-3.5 py-2 rounded-lg border border-indigo-500/25 transition-all cursor-pointer"
          >
            <span>Show All Colleges</span>
          </button>
        )}
      </div>

      {/* Main Listing Split Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left Filter Sidebar */}
        <aside className="lg:col-span-3 flex flex-col gap-6">
          <div className="glass p-6 rounded-2xl border border-white/10 flex flex-col gap-6">
            <div className="flex justify-between items-center pb-4 border-b border-white/5">
              <span className="flex items-center gap-2 text-sm font-bold text-white">
                <SlidersHorizontal className="h-4 w-4 text-indigo-400" />
                Filters
              </span>
              <button 
                onClick={handleResetFilters}
                className="text-[10px] text-gray-400 hover:text-white transition-colors cursor-pointer"
              >
                Reset All
              </button>
            </div>

            {/* Saved Toggle (Auth Only) */}
            {isLoggedIn && (
              <div className="flex items-center justify-between p-2.5 bg-slate-900/50 border border-white/5 rounded-xl">
                <label htmlFor="savedOnlyToggle" className="flex items-center gap-2 text-xs font-semibold text-gray-300 cursor-pointer">
                  <Bookmark className={`h-4 w-4 ${querySavedOnly ? 'fill-amber-400 text-amber-400' : 'text-gray-400'}`} />
                  Saved Only
                </label>
                <input
                  id="savedOnlyToggle"
                  type="checkbox"
                  checked={querySavedOnly}
                  onChange={(e) => updateUrlParams({ savedOnly: e.target.checked ? 'true' : null })}
                  className="rounded border-gray-300 text-indigo-600 focus:ring-indigo-500 h-4 w-4 cursor-pointer"
                />
              </div>
            )}

            {/* Location selector */}
            {!querySavedOnly && (
              <div className="flex flex-col gap-2">
                <label className="flex items-center gap-1.5 text-xs font-semibold text-gray-400">
                  <MapPin className="h-3.5 w-3.5 text-indigo-400" />
                  Location
                </label>
                <select
                  value={queryLocation}
                  onChange={(e) => updateUrlParams({ location: e.target.value === 'All Locations' ? null : e.target.value })}
                  className="w-full bg-slate-900 border border-white/10 rounded-lg text-xs text-white p-2.5 outline-none focus:border-indigo-500"
                >
                  {locations.map((loc, idx) => (
                    <option key={idx} value={loc}>{loc}</option>
                  ))}
                </select>
              </div>
            )}

            {/* Fees Limit Slider */}
            {!querySavedOnly && (
              <div className="flex flex-col gap-3">
                <div className="flex justify-between items-center">
                  <label className="flex items-center gap-1.5 text-xs font-semibold text-gray-400">
                    <IndianRupee className="h-3.5 w-3.5 text-indigo-400" />
                    Max Fees (Annual)
                  </label>
                  <span className="text-[10px] bg-slate-800 text-indigo-300 px-2 py-0.5 rounded font-mono font-bold">
                    {queryMaxFees ? `₹${(Number(queryMaxFees)/100000).toFixed(1)}L` : 'Any'}
                  </span>
                </div>
                <input
                  type="range"
                  min="100000"
                  max="600000"
                  step="25000"
                  value={queryMaxFees || '600000'}
                  onChange={(e) => updateUrlParams({ maxFees: e.target.value })}
                  className="w-full accent-indigo-500 h-1 bg-slate-800 rounded-lg cursor-pointer"
                />
                <div className="flex justify-between text-[9px] text-gray-500">
                  <span>1.0L</span>
                  <span>3.5L</span>
                  <span>6.0L</span>
                </div>
              </div>
            )}

            {/* Minimum Rating Selector */}
            {!querySavedOnly && (
              <div className="flex flex-col gap-2">
                <label className="flex items-center gap-1.5 text-xs font-semibold text-gray-400">
                  <Star className="h-3.5 w-3.5 text-indigo-400" />
                  Minimum Rating
                </label>
                <div className="grid grid-cols-2 gap-2">
                  {[4.5, 4.0].map((star) => (
                    <button
                      key={star}
                      type="button"
                      onClick={() => updateUrlParams({ minRating: queryMinRating === String(star) ? null : String(star) })}
                      className={`flex items-center justify-center gap-1 py-1.5 rounded-lg border text-xs font-bold transition-all cursor-pointer ${
                        queryMinRating === String(star)
                          ? 'bg-amber-500/10 border-amber-500/50 text-amber-400'
                          : 'border-white/5 text-gray-400 hover:text-white hover:bg-white/5'
                      }`}
                    >
                      <Star className="h-3 w-3 fill-current" />
                      <span>{star}+ Stars</span>
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        </aside>

        {/* Right Search Grid Listing */}
        <main className="lg:col-span-9 flex flex-col gap-6">
          {/* Main Search Input */}
          {!querySavedOnly && (
            <div className="w-full">
              <SearchBar 
                initialValue={querySearch} 
                onSearch={(val) => updateUrlParams({ search: val || null })} 
                placeholder="Search by college name..."
              />
            </div>
          )}

          {error && (
            <div className="flex flex-col gap-3 p-6 glass border-red-500/20 rounded-2xl bg-red-950/10">
              <p className="text-sm font-semibold text-red-400">Fetch Failed</p>
              <p className="text-xs text-gray-400 leading-relaxed">{error}</p>
              <button 
                onClick={fetchColleges}
                className="flex items-center gap-1.5 bg-red-500/10 hover:bg-red-500/20 border border-red-500/25 text-red-400 text-xs px-3 py-1.5 rounded-lg w-fit mt-1 transition-all cursor-pointer"
              >
                <RefreshCw className="h-3 w-3" />
                Retry Connection
              </button>
            </div>
          )}

          {loading ? (
            renderSkeleton()
          ) : colleges.length > 0 ? (
            <div className="flex flex-col gap-8">
              {/* Cards Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {colleges.map((college) => (
                  <div key={college.id} className="h-full">
                    <CollegeCard college={college} />
                  </div>
                ))}
              </div>

              {/* Pagination Controls */}
              {pagination && pagination.pages > 1 && !querySavedOnly && (
                <div className="flex justify-center items-center gap-2 pt-4">
                  <button
                    onClick={() => updateUrlParams({ page: String(pagination.page - 1) })}
                    disabled={pagination.page <= 1}
                    className="px-3.5 py-1.5 rounded-lg border border-white/5 bg-slate-900 text-xs font-semibold hover:bg-white/5 disabled:opacity-50 disabled:hover:bg-slate-900 transition-all cursor-pointer"
                  >
                    Prev
                  </button>
                  
                  {Array.from({ length: pagination.pages }, (_, index) => (
                    <button
                      key={index + 1}
                      onClick={() => updateUrlParams({ page: String(index + 1) })}
                      className={`h-8 w-8 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                        pagination.page === index + 1
                          ? 'bg-indigo-600 border border-indigo-500 text-white shadow-md shadow-indigo-600/10'
                          : 'border border-white/5 bg-slate-900 text-gray-400 hover:text-white hover:bg-white/5'
                      }`}
                    >
                      {index + 1}
                    </button>
                  ))}

                  <button
                    onClick={() => updateUrlParams({ page: String(pagination.page + 1) })}
                    disabled={pagination.page >= pagination.pages}
                    className="px-3.5 py-1.5 rounded-lg border border-white/5 bg-slate-900 text-xs font-semibold hover:bg-white/5 disabled:opacity-50 disabled:hover:bg-slate-900 transition-all cursor-pointer"
                  >
                    Next
                  </button>
                </div>
              )}
            </div>
          ) : (
            /* Empty State */
            <div className="glass p-12 text-center rounded-3xl border border-white/5 flex flex-col items-center gap-4">
              <span className="text-4xl text-gray-600 select-none">🔍</span>
              <h3 className="text-lg font-bold text-white mt-2">No colleges match your criteria</h3>
              <p className="text-xs text-gray-400 max-w-sm leading-relaxed">
                We couldn't find any results. Try adjusting your search query, increasing your fee slider, or clearing filters.
              </p>
              <button 
                onClick={handleResetFilters}
                className="mt-2 bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold px-4 py-2.5 rounded-lg shadow-md transition-all hover:scale-102 cursor-pointer"
              >
                Clear All Filters
              </button>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}

export default function CollegesPage() {
  return (
    <Suspense fallback={
      <div className="flex justify-center items-center min-h-[300px]">
        <RefreshCw className="h-8 w-8 text-indigo-500 animate-spin" />
      </div>
    }>
      <CollegesContent />
    </Suspense>
  );
}
