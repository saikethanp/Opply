import { Building2, Briefcase, GraduationCap, Award, Code, BookOpen } from 'lucide-react';
import Link from 'next/link';

const categories = [
  {
    name: 'Government Schemes',
    description: 'Central & state schemes',
    icon: Building2,
    href: '/opportunities?category=Government Schemes',
    color: 'bg-orange-50 text-orange-600',
    hoverColor: 'group-hover:bg-orange-600 group-hover:text-white',
    borderColor: 'hover:border-orange-200 hover:shadow-orange-100'
  },
  {
    name: 'Internships',
    description: 'Paid & unpaid internships',
    icon: Briefcase,
    href: '/opportunities?category=Internships',
    color: 'bg-blue-50 text-blue-600',
    hoverColor: 'group-hover:bg-blue-600 group-hover:text-white',
    borderColor: 'hover:border-blue-200 hover:shadow-blue-100'
  },
  {
    name: 'Jobs',
    description: 'Full-time opportunities',
    icon: GraduationCap,
    href: '/opportunities?category=Jobs',
    color: 'bg-emerald-50 text-emerald-600',
    hoverColor: 'group-hover:bg-emerald-600 group-hover:text-white',
    borderColor: 'hover:border-emerald-200 hover:shadow-emerald-100'
  },
  {
    name: 'Scholarships',
    description: 'Merit & need-based',
    icon: Award,
    href: '/opportunities?category=Scholarships',
    color: 'bg-purple-50 text-purple-600',
    hoverColor: 'group-hover:bg-purple-600 group-hover:text-white',
    borderColor: 'hover:border-purple-200 hover:shadow-purple-100'
  },
  {
    name: 'Hackathons',
    description: 'Compete & build',
    icon: Code,
    href: '/opportunities?category=Hackathons',
    color: 'bg-pink-50 text-pink-600',
    hoverColor: 'group-hover:bg-pink-600 group-hover:text-white',
    borderColor: 'hover:border-pink-200 hover:shadow-pink-100'
  },
  {
    name: 'Free Certifications',
    description: 'Skill up for free',
    icon: BookOpen,
    href: '/opportunities?category=Free Certifications',
    color: 'bg-indigo-50 text-indigo-600',
    hoverColor: 'group-hover:bg-indigo-600 group-hover:text-white',
    borderColor: 'hover:border-indigo-200 hover:shadow-indigo-100'
  },
];

export default function CategorySection() {
  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-24">
      <div className="text-center mb-16">
        <h2 className="text-4xl font-bold tracking-tight text-slate-900 font-poppins mb-6">
          Explore Categories
        </h2>
        <p className="text-slate-600 max-w-2xl mx-auto text-lg font-medium">
          Find the perfect opportunity tailored to your career goals and educational background.
        </p>
      </div>
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {categories.map((category) => (
          <Link
            key={category.name}
            href={category.href}
            className={`group relative flex items-center gap-6 rounded-3xl border border-slate-100 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:shadow-xl ${category.borderColor}`}
          >
            <div className={`flex h-20 w-20 shrink-0 items-center justify-center rounded-2xl transition-colors duration-300 ${category.color} ${category.hoverColor}`}>
              <category.icon className="h-10 w-10" aria-hidden="true" />
            </div>
            <div>
              <h3 className="text-xl font-bold text-slate-900 font-poppins mb-2 group-hover:text-slate-900 transition-colors">
                {category.name}
              </h3>
              <p className="text-sm text-slate-500 font-medium">
                {category.description}
              </p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
