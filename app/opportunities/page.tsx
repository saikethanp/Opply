import { getFilteredOpportunities } from '@/lib/getOpportunities';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import ClientOpportunityList from '@/components/ClientOpportunityList';
import { Search } from 'lucide-react';

export const revalidate = 0; // Dynamic page

export default async function OpportunitiesPage({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  const resolvedParams = await searchParams;
  const query = typeof resolvedParams.q === 'string' ? resolvedParams.q : '';
  const category = typeof resolvedParams.category === 'string' ? resolvedParams.category : '';

  const opportunities = await getFilteredOpportunities(query, category);

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      <Navbar />
      <main className="flex-grow mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 w-full">
        <div className="mb-12">
          <h1 className="text-4xl font-bold tracking-tight text-slate-900 font-poppins mb-4">
            {category ? `${category}` : 'All Opportunities'}
            {query && <span className="text-blue-600"> matching "{query}"</span>}
          </h1>
          <p className="text-slate-600 font-medium text-lg">
            Browse through our curated list of opportunities to find your next big move.
          </p>
        </div>

        <ClientOpportunityList initialOpportunities={opportunities} />
      </main>
      <Footer />
    </div>
  );
}
