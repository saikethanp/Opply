'use client';

import { useState } from 'react';
import { Opportunity } from '@/types/opportunity';
import OpportunityCard from './OpportunityCard';
import OpportunityDetails from './OpportunityDetails';
import { Sparkles, ArrowRight } from 'lucide-react';
import Link from 'next/link';

export default function TrendingOpportunities({ opportunities }: { opportunities: Opportunity[] }) {
  const [selected, setSelected] = useState<Opportunity | null>(null);

  if (!opportunities || opportunities.length === 0) {
    return (
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-24 text-center">
        <div className="inline-flex items-center justify-center h-20 w-20 rounded-3xl bg-slate-100 mb-6 shadow-inner">
          <Sparkles className="h-10 w-10 text-slate-400" />
        </div>
        <h2 className="text-3xl font-bold tracking-tight text-slate-900 font-poppins mb-3">
          Trending Opportunities
        </h2>
        <p className="text-slate-500 max-w-md mx-auto font-medium text-lg">
          No opportunities found at the moment. Check back later for new updates!
        </p>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-24">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-12 gap-4">
        <div>
          <h2 className="text-3xl font-bold tracking-tight text-slate-900 font-poppins flex items-center gap-3 mb-3">
            <Sparkles className="h-8 w-8 text-blue-600" />
            Trending Opportunities
          </h2>
          <p className="text-slate-600 font-medium text-lg">
            Discover the most popular opportunities right now.
          </p>
        </div>
        <Link 
          href="/opportunities" 
          className="inline-flex items-center gap-2 text-sm font-bold text-blue-600 hover:text-blue-700 transition-colors group"
        >
          View all opportunities
          <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
        </Link>
      </div>
      
      <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {opportunities.map((opp) => (
          <OpportunityCard 
            key={opp.id} 
            opportunity={opp} 
            onClick={() => setSelected(opp)} 
          />
        ))}
      </div>

      <OpportunityDetails 
        opportunity={selected} 
        onClose={() => setSelected(null)} 
      />
    </div>
  );
}
