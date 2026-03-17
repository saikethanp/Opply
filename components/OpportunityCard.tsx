'use client';

import { MapPin, Calendar, Bookmark, ArrowUpRight } from 'lucide-react';
import { Opportunity } from '@/types/opportunity';
import { useBookmarks } from '@/hooks/useBookmarks';

export default function OpportunityCard({ opportunity, onClick }: { opportunity: Opportunity, onClick: () => void }) {
  const { isBookmarked, toggleBookmark, mounted } = useBookmarks();
  const bookmarked = mounted ? isBookmarked(opportunity.id) : false;

  return (
    <div 
      onClick={onClick}
      className="bg-white rounded-3xl p-6 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 border border-slate-100 group cursor-pointer flex flex-col h-full"
    >
      <div className="flex justify-between items-start mb-4">
        <span className="inline-flex items-center rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700 ring-1 ring-inset ring-blue-700/10">
          {opportunity.category}
        </span>
        <button 
          className={`p-2 -mr-2 -mt-2 rounded-full transition-colors ${bookmarked ? 'text-blue-600 bg-blue-50' : 'text-slate-400 hover:text-blue-600 hover:bg-blue-50'}`}
          onClick={(e) => { 
            e.stopPropagation(); 
            toggleBookmark(opportunity.id); 
          }}
        >
          <Bookmark className="h-5 w-5" fill={bookmarked ? "currentColor" : "none"} />
        </button>
      </div>
      
      <h3 className="text-xl font-bold text-slate-900 mb-2 font-poppins group-hover:text-blue-600 transition-colors line-clamp-2">
        {opportunity.title}
      </h3>
      <p className="text-slate-600 font-medium mb-4 line-clamp-1">{opportunity.provider}</p>
      
      <div className="mt-auto space-y-3">
        {opportunity.location && (
          <div className="flex items-center text-sm text-slate-500 font-medium">
            <MapPin className="h-4 w-4 mr-2 text-slate-400 shrink-0" />
            <span className="truncate">{opportunity.location}</span>
          </div>
        )}
        {opportunity.deadline && (
          <div className="flex items-center text-sm text-slate-500 font-medium">
            <Calendar className="h-4 w-4 mr-2 text-slate-400 shrink-0" />
            <span>Deadline: {opportunity.deadline}</span>
          </div>
        )}
      </div>

      <div className="mt-6 pt-6 border-t border-slate-100 flex items-center justify-between">
        <span className="text-sm font-bold text-blue-600 group-hover:text-blue-700">View Details</span>
        <div className="h-10 w-10 rounded-full bg-slate-50 flex items-center justify-center group-hover:bg-blue-600 group-hover:text-white transition-colors text-slate-400 shadow-sm">
          <ArrowUpRight className="h-5 w-5" />
        </div>
      </div>
    </div>
  );
}
