export type Category = 
  | 'Government Schemes'
  | 'Internships'
  | 'Jobs'
  | 'Scholarships'
  | 'Hackathons'
  | 'Free Certifications'
  | string;

export interface Opportunity {
  id: string;
  title: string;
  category: Category;
  provider: string;
  location?: string | null;
  description?: string | null;
  eligibility?: string[] | null;
  deadline?: string | null;
  apply_link?: string | null;
  applyLink?: string | null;
  logo_url?: string | null;
  logoUrl?: string | null;
  source?: string | null;
  created_at?: string | null;
  createdAt?: string | null;
}
