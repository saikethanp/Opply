'use client';

import { useEffect, useState } from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { useBookmarks } from '@/hooks/useBookmarks';
import { getOpportunitiesByIds } from '@/lib/getOpportunities';
import { Opportunity } from '@/types/opportunity';
import ClientOpportunityList from '@/components/ClientOpportunityList';
import { Bookmark } from 'lucide-react';

export default function SavedPage() {
  const { bookmarks, mounted } = useBookmarks();
  const [opportunities, setOpportunities] = useState<Opportunity[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!mounted) return;
    
    async function fetchSaved() {
      if (bookmarks.length === 0) {
        setOpportunities([]);
        setLoading(false);
        return;
      }
      const data = await getOpportunitiesByIds(bookmarks);
      setOpportunities(data);
      setLoading(false);
    }
    
    fetchSaved();
  }, [bookmarks, mounted]);

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      <Navbar />
      <main className="flex-grow mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 w-full">
        <div className="flex items-center gap-4 mb-12">
          <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-blue-100 text-blue-600 shadow-sm">
            <Bookmark className="h-8 w-8" fill="currentColor" />
          </div>
          <div>
            <h1 className="text-4xl font-bold tracking-tight text-slate-900 font-poppins mb-2">
              Saved Opportunities
            </h1>
            <p className="text-slate-600 font-medium text-lg">
              Your bookmarked opportunities for easy access later.
            </p>
          </div>
        </div>
        
        {!mounted || loading ? (
          <div className="text-center py-20">
            <div className="inline-block h-8 w-8 animate-spin rounded-full border-4 border-solid border-blue-600 border-r-transparent align-[-0.125em] motion-reduce:animate-[spin_1.5s_linear_infinite]"></div>
            <p className="mt-4 text-slate-500 font-medium">Loading your saved opportunities...</p>
          </div>
        ) : opportunities.length === 0 ? (
          <div className="text-center py-24 bg-white rounded-3xl border border-slate-100 shadow-sm">
            <div className="inline-flex h-20 w-20 items-center justify-center rounded-full bg-slate-50 mb-6">
              <Bookmark className="h-10 w-10 text-slate-300" />
            </div>
            <h3 className="text-2xl font-bold text-slate-900 font-poppins mb-3">No saved opportunities</h3>
            <p className="text-slate-500 font-medium text-lg max-w-md mx-auto">
              You haven't saved any opportunities yet. Browse and bookmark ones you're interested in!
            </p>
          </div>
        ) : (
          <ClientOpportunityList initialOpportunities={opportunities} />
        )}
      </main>
      <Footer />
    </div>
  );
}
