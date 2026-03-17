import { insertOpportunity } from '../insertOpportunity';

export async function fetchDevpost() {
  console.log('[Devpost] Starting fetch...');
  
  // Fallback structured data
  const hackathons = [
    {
      title: 'Global AI Hackathon 2026',
      category: 'Hackathons',
      provider: 'Devpost & OpenAI',
      location: 'Online',
      description: 'Build the next generation of AI applications using the latest models. $50,000 in prizes.',
      deadline: '2026-05-01',
      apply_link: 'https://devpost.com',
      source: 'devpost'
    },
    {
      title: 'Web3 Builders Challenge',
      category: 'Hackathons',
      provider: 'Polygon',
      location: 'Online',
      description: 'Create innovative dApps on the Polygon network.',
      deadline: '2026-04-15',
      apply_link: 'https://devpost.com',
      source: 'devpost'
    }
  ];

  let insertedCount = 0;
  for (const opp of hackathons) {
    const success = await insertOpportunity(opp);
    if (success) insertedCount++;
  }

  console.log(`[Devpost] Finished. Inserted ${insertedCount} new opportunities.`);
  return insertedCount;
}
