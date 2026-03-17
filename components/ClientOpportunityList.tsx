'use client';

import { useState } from 'react';
import { Opportunity } from '@/types/opportunity';
import OpportunityCard from './OpportunityCard';
import OpportunityDetails from './OpportunityDetails';

export default function ClientOpportunityList({ initialOpportunities }: { initialOpportunities: Opportunity[] }) {
  const [selected, setSelected] = useState<Opportunity | null>(null);

  if (!initialOpportunities || initialOpportunities.length === 0) {
    return (
      <div className="text-center py-20">
        <p className="text-slate-500 font-medium text-lg">No opportunities found.</p>
      </div>
    );
  }

  return (
    <>
      <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {initialOpportunities.map((opp) => (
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
    </>
  );
}
