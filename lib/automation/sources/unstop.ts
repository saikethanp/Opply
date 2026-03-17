import { insertOpportunity } from '../insertOpportunity';

export async function fetchUnstop() {
  console.log('[Unstop] Starting fetch...');
  
  const opportunities = [
    {
      title: 'Tata Imagination Challenge 2026',
      category: 'Internships',
      provider: 'Tata Group',
      location: 'India',
      description: 'A unique competition that offers students a chance to showcase their ideas and win internships at Tata.',
      deadline: '2026-06-30',
      apply_link: 'https://unstop.com',
      source: 'unstop'
    },
    {
      title: 'Amazon SDE Internship Drive',
      category: 'Internships',
      provider: 'Amazon',
      location: 'Bangalore / Hyderabad',
      description: 'Summer internship opportunity for pre-final year students.',
      deadline: '2026-03-31',
      apply_link: 'https://unstop.com',
      source: 'unstop'
    }
  ];

  let insertedCount = 0;
  for (const opp of opportunities) {
    const success = await insertOpportunity(opp);
    if (success) insertedCount++;
  }

  console.log(`[Unstop] Finished. Inserted ${insertedCount} new opportunities.`);
  return insertedCount;
}
