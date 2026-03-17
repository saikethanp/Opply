import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import CategorySection from '@/components/CategorySection';
import TrendingOpportunities from '@/components/TrendingOpportunities';
import Footer from '@/components/Footer';
import { getAllOpportunities } from '@/lib/getOpportunities';

export const revalidate = 60; // Revalidate every minute

export default async function Home() {
  const opportunities = await getAllOpportunities();
  
  // Take only the first 6 for trending
  const trending = opportunities.slice(0, 6);

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      <Navbar />
      <main className="flex-grow">
        <Hero />
        <CategorySection />
        <TrendingOpportunities opportunities={trending} />
      </main>
      <Footer />
    </div>
  );
}
