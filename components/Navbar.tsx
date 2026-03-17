import Link from 'next/link';
import { Search, Menu } from 'lucide-react';

export default function Navbar() {
  return (
    <nav className="sticky top-0 z-50 w-full border-b border-slate-200/80 bg-white/80 backdrop-blur-xl">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link href="/" className="flex items-center gap-3 group">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-600 text-white shadow-lg shadow-blue-600/20 group-hover:scale-105 transition-transform">
            <Search className="h-5 w-5" />
          </div>
          <span className="text-2xl font-bold tracking-tight text-slate-900 font-poppins">
            Opportunity Hub
          </span>
        </Link>

        <div className="hidden lg:flex items-center gap-2">
          <Link href="/" className="rounded-full bg-blue-50 px-5 py-2.5 text-sm font-bold text-blue-700 transition-colors">
            Home
          </Link>
          <Link href="/opportunities" className="rounded-full px-5 py-2.5 text-sm font-bold text-slate-600 hover:bg-slate-100 hover:text-slate-900 transition-colors">
            Opportunities
          </Link>
          <Link href="/opportunities?category=Internships" className="rounded-full px-5 py-2.5 text-sm font-bold text-slate-600 hover:bg-slate-100 hover:text-slate-900 transition-colors">
            Internships
          </Link>
          <Link href="/opportunities?category=Government Schemes" className="rounded-full px-5 py-2.5 text-sm font-bold text-slate-600 hover:bg-slate-100 hover:text-slate-900 transition-colors">
            Schemes
          </Link>
          <Link href="/saved" className="rounded-full px-5 py-2.5 text-sm font-bold text-slate-600 hover:bg-slate-100 hover:text-slate-900 transition-colors">
            Saved
          </Link>
        </div>

        <div className="hidden md:flex items-center gap-6">
          <Link href="/login" className="text-sm font-bold text-slate-600 hover:text-blue-600 transition-colors">
            Log in
          </Link>
          <Link href="/admin" className="rounded-full bg-slate-900 px-6 py-3 text-sm font-bold text-white shadow-md hover:bg-slate-800 hover:shadow-lg hover:-translate-y-0.5 transition-all">
            Post Opportunity
          </Link>
        </div>
        
        <button className="md:hidden p-2 text-slate-600 hover:bg-slate-100 rounded-lg transition-colors">
          <Menu className="h-6 w-6" />
        </button>
      </div>
    </nav>
  );
}
