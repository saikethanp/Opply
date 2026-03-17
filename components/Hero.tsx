'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Search, ArrowRight } from 'lucide-react';

export default function Hero() {
  const [search, setSearch] = useState('');
  const router = useRouter();

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (search.trim()) {
      router.push(`/opportunities?q=${encodeURIComponent(search)}`);
    } else {
      router.push('/opportunities');
    }
  };

  return (
    <div className="relative isolate overflow-hidden bg-white">
      <div className="absolute inset-x-0 -top-40 -z-10 transform-gpu overflow-hidden blur-3xl sm:-top-80" aria-hidden="true">
        <div className="relative left-[calc(50%-11rem)] aspect-[1155/678] w-[36.125rem] -translate-x-1/2 rotate-[30deg] bg-gradient-to-tr from-blue-200 to-indigo-400 opacity-20 sm:left-[calc(50%-30rem)] sm:w-[72.1875rem]" style={{ clipPath: 'polygon(74.1% 44.1%, 100% 61.6%, 97.5% 26.9%, 85.5% 0.1%, 80.7% 2%, 72.5% 32.5%, 60.2% 62.4%, 52.4% 68.1%, 47.5% 58.3%, 45.2% 34.5%, 27.5% 76.7%, 0.1% 64.9%, 17.9% 100%, 27.6% 76.8%, 76.1% 97.7%, 74.1% 44.1%)' }}></div>
      </div>
      
      <div className="mx-auto max-w-7xl px-6 pb-24 pt-20 sm:pb-32 lg:flex lg:px-8 lg:py-40 items-center">
        <div className="mx-auto max-w-2xl lg:mx-0 lg:max-w-xl lg:flex-shrink-0 lg:pt-8">
          <div className="mt-24 sm:mt-32 lg:mt-16">
            <a href="#" className="inline-flex space-x-6 group">
              <span className="rounded-full bg-blue-600/10 px-4 py-1.5 text-sm font-bold leading-6 text-blue-600 ring-1 ring-inset ring-blue-600/20 group-hover:bg-blue-600/20 transition-colors">
                What's new
              </span>
              <span className="inline-flex items-center space-x-2 text-sm font-bold leading-6 text-slate-600 group-hover:text-slate-900 transition-colors">
                <span>Just shipped v1.0</span>
                <ArrowRight className="h-4 w-4 text-slate-400 group-hover:translate-x-1 transition-transform" />
              </span>
            </a>
          </div>
          <h1 className="mt-10 text-5xl font-bold tracking-tight text-slate-900 sm:text-7xl font-poppins leading-[1.1]">
            Your next <span className="text-blue-600">big move</span> starts here.
          </h1>
          <p className="mt-6 text-xl leading-8 text-slate-600 font-medium">
            Access 5,000+ verified government schemes, internships, and scholarships across India. Find the perfect opportunity to accelerate your career.
          </p>
          <div className="mt-10 flex items-center gap-x-6">
            <form onSubmit={handleSearch} className="relative w-full max-w-lg group">
              <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-6">
                <Search className="h-6 w-6 text-slate-400 group-focus-within:text-blue-600 transition-colors" aria-hidden="true" />
              </div>
              <input
                type="text"
                name="search"
                id="search"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="block w-full rounded-full border-0 py-5 pl-16 pr-36 text-slate-900 shadow-2xl shadow-slate-200/50 ring-1 ring-inset ring-slate-200 placeholder:text-slate-400 focus:ring-2 focus:ring-inset focus:ring-blue-600 sm:text-lg sm:leading-6 bg-white transition-all font-medium"
                placeholder="Search scholarships, jobs..."
              />
              <button type="submit" className="absolute right-2.5 top-2.5 bottom-2.5 rounded-full bg-blue-600 px-8 text-sm font-bold text-white shadow-lg shadow-blue-600/20 hover:bg-blue-700 hover:-translate-y-0.5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 transition-all">
                Search
              </button>
            </form>
          </div>
        </div>
        
        <div className="mx-auto mt-16 flex max-w-2xl sm:mt-24 lg:ml-10 lg:mr-0 lg:mt-0 lg:max-w-none lg:flex-none xl:ml-32">
          <div className="max-w-3xl flex-none sm:max-w-5xl lg:max-w-none">
            <div className="rounded-3xl bg-slate-50/50 p-4 ring-1 ring-inset ring-slate-200/50 lg:rounded-[2.5rem] lg:p-4">
              <div className="rounded-2xl bg-white shadow-2xl shadow-slate-200/50 ring-1 ring-slate-200/50 overflow-hidden h-[400px] w-[600px] relative flex items-center justify-center">
                <div className="absolute inset-0 bg-gradient-to-br from-blue-50 to-indigo-50 opacity-50"></div>
                <div className="relative z-10 grid grid-cols-2 gap-6 p-8 w-full">
                  <div className="bg-white p-8 rounded-3xl shadow-lg shadow-slate-200/50 border border-slate-100 transform -rotate-3 hover:rotate-0 hover:-translate-y-2 transition-all duration-300">
                    <div className="w-12 h-12 bg-blue-100 rounded-2xl mb-6"></div>
                    <div className="h-5 bg-slate-100 rounded-lg w-3/4 mb-3"></div>
                    <div className="h-4 bg-slate-50 rounded-lg w-1/2"></div>
                  </div>
                  <div className="bg-white p-8 rounded-3xl shadow-lg shadow-slate-200/50 border border-slate-100 transform translate-y-12 rotate-3 hover:rotate-0 hover:-translate-y-2 transition-all duration-300">
                    <div className="w-12 h-12 bg-emerald-100 rounded-2xl mb-6"></div>
                    <div className="h-5 bg-slate-100 rounded-lg w-3/4 mb-3"></div>
                    <div className="h-4 bg-slate-50 rounded-lg w-1/2"></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
