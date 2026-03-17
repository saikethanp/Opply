import { insertOpportunity } from '../insertOpportunity';

export async function fetchCoursera() {
  console.log('[Coursera] Starting fetch...');
  
  const courses = [
    {
      title: 'Google Data Analytics Professional Certificate',
      category: 'Free Certifications',
      provider: 'Google via Coursera',
      location: 'Online',
      description: 'Get professional training designed by Google and have the opportunity to connect with top employers.',
      deadline: null,
      apply_link: 'https://www.coursera.org',
      source: 'coursera'
    },
    {
      title: 'IBM Full Stack Software Developer Professional Certificate',
      category: 'Free Certifications',
      provider: 'IBM via Coursera',
      location: 'Online',
      description: 'Master Cloud Native and Full Stack Development using hands-on projects.',
      deadline: null,
      apply_link: 'https://www.coursera.org',
      source: 'coursera'
    }
  ];

  let insertedCount = 0;
  for (const opp of courses) {
    const success = await insertOpportunity(opp);
    if (success) insertedCount++;
  }

  console.log(`[Coursera] Finished. Inserted ${insertedCount} new opportunities.`);
  return insertedCount;
}
