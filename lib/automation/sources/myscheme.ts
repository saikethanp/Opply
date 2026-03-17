import { insertOpportunity } from '../insertOpportunity';

export async function fetchMyScheme() {
  console.log('[MyScheme] Starting fetch...');
  
  const schemes = [
    {
      title: 'Pradhan Mantri Kaushal Vikas Yojana (PMKVY)',
      category: 'Government Schemes',
      provider: 'Government of India',
      location: 'Pan India',
      description: 'Skill certification scheme to enable Indian youth to take up industry-relevant skill training.',
      deadline: null,
      apply_link: 'https://www.myscheme.gov.in',
      source: 'myscheme'
    },
    {
      title: 'National Scholarship Portal - Post Matric',
      category: 'Scholarships',
      provider: 'Ministry of Minority Affairs',
      location: 'India',
      description: 'Scholarships for students studying in class 11, 12, and above.',
      deadline: '2026-10-31',
      apply_link: 'https://scholarships.gov.in',
      source: 'myscheme'
    }
  ];

  let insertedCount = 0;
  for (const opp of schemes) {
    const success = await insertOpportunity(opp);
    if (success) insertedCount++;
  }

  console.log(`[MyScheme] Finished. Inserted ${insertedCount} new opportunities.`);
  return insertedCount;
}
