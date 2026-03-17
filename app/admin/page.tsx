import { getAdminOpportunities } from '@/lib/admin';
import AdminDashboard from '@/components/AdminDashboard';

export const revalidate = 0; // Dynamic page

export default async function AdminPage() {
  const opportunities = await getAdminOpportunities();

  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold tracking-tight text-slate-900 font-poppins mb-2">
          Dashboard
        </h1>
        <p className="text-slate-600 font-medium">
          Manage your opportunities, view stats, and update content.
        </p>
      </div>

      <AdminDashboard initialOpportunities={opportunities} />
    </div>
  );
}
