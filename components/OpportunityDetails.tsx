'use client';

import { motion, AnimatePresence } from 'motion/react';
import { X, MapPin, Calendar, Building2, ExternalLink, CheckCircle2 } from 'lucide-react';
import { Opportunity } from '@/types/opportunity';

interface Props {
  opportunity: Opportunity | null;
  onClose: () => void;
}

export default function OpportunityDetails({ opportunity, onClose }: Props) {
  return (
    <AnimatePresence>
      {opportunity && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm z-50"
          />
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed inset-y-0 right-0 w-full max-w-md bg-white shadow-2xl z-50 overflow-y-auto border-l border-slate-200"
          >
            <div className="sticky top-0 bg-white/80 backdrop-blur-md border-b border-slate-100 px-6 py-4 flex items-center justify-between z-10">
              <span className="inline-flex items-center rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700 ring-1 ring-inset ring-blue-700/10">
                {opportunity.category}
              </span>
              <button
                onClick={onClose}
                className="p-2 rounded-full hover:bg-slate-100 text-slate-500 transition-colors"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="p-6 space-y-8">
              <div>
                <h2 className="text-2xl font-bold text-slate-900 font-poppins mb-4">
                  {opportunity.title}
                </h2>
                <div className="flex items-center text-slate-600 font-medium mb-4">
                  <Building2 className="h-5 w-5 mr-3 text-slate-400 shrink-0" />
                  {opportunity.provider}
                </div>
                <div className="flex flex-col gap-3">
                  {opportunity.location && (
                    <div className="flex items-center text-sm text-slate-600 font-medium">
                      <MapPin className="h-4 w-4 mr-3 text-slate-400 shrink-0" />
                      {opportunity.location}
                    </div>
                  )}
                  {opportunity.deadline && (
                    <div className="flex items-center text-sm text-slate-600 font-medium">
                      <Calendar className="h-4 w-4 mr-3 text-slate-400 shrink-0" />
                      Deadline: {opportunity.deadline}
                    </div>
                  )}
                </div>
              </div>

              {opportunity.description && (
                <div>
                  <h3 className="text-lg font-bold text-slate-900 mb-3 font-poppins">About this opportunity</h3>
                  <p className="text-slate-600 leading-relaxed text-sm whitespace-pre-wrap font-medium">
                    {opportunity.description}
                  </p>
                </div>
              )}

              {opportunity.eligibility && opportunity.eligibility.length > 0 && (
                <div>
                  <h3 className="text-lg font-bold text-slate-900 mb-3 font-poppins">Eligibility Criteria</h3>
                  <ul className="space-y-3">
                    {opportunity.eligibility.map((criterion, idx) => (
                      <li key={idx} className="flex items-start text-sm text-slate-600 font-medium">
                        <CheckCircle2 className="h-5 w-5 mr-3 text-blue-600 shrink-0" />
                        <span className="leading-relaxed">{criterion}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              <div className="pt-6 pb-8">
                <a
                  href={opportunity.apply_link || opportunity.applyLink || '#'}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex w-full items-center justify-center gap-2 rounded-2xl bg-blue-600 px-8 py-4 text-sm font-bold text-white shadow-lg shadow-blue-600/20 hover:bg-blue-700 hover:shadow-xl hover:-translate-y-0.5 transition-all focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
                >
                  Apply Now
                  <ExternalLink className="h-4 w-4" />
                </a>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
