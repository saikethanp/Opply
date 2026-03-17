'use client';

import { useState } from 'react';
import { Opportunity } from '@/types/opportunity';
import { Plus, Edit2, Trash2, Search, X, Briefcase, Building2, GraduationCap, Award } from 'lucide-react';
import { addOpportunity, updateOpportunity, deleteOpportunity } from '@/lib/admin';
import { useRouter } from 'next/navigation';

export default function AdminDashboard({ initialOpportunities }: { initialOpportunities: Opportunity[] }) {
  const [opportunities, setOpportunities] = useState<Opportunity[]>(initialOpportunities);
  const [search, setSearch] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingOpp, setEditingOpp] = useState<Opportunity | null>(null);
  const [isDeleting, setIsDeleting] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const router = useRouter();

  // Form state
  const [formData, setFormData] = useState({
    title: '',
    category: 'Internships',
    provider: '',
    location: '',
    description: '',
    eligibility: '',
    deadline: '',
    apply_link: ''
  });

  const filteredOpps = opportunities.filter(opp => 
    opp.title.toLowerCase().includes(search.toLowerCase()) ||
    opp.provider.toLowerCase().includes(search.toLowerCase())
  );

  const stats = {
    total: opportunities.length,
    internships: opportunities.filter(o => o.category === 'Internships').length,
    jobs: opportunities.filter(o => o.category === 'Jobs').length,
    schemes: opportunities.filter(o => o.category === 'Government Schemes').length,
  };

  const openAddModal = () => {
    setEditingOpp(null);
    setFormData({
      title: '',
      category: 'Internships',
      provider: '',
      location: '',
      description: '',
      eligibility: '',
      deadline: '',
      apply_link: ''
    });
    setIsModalOpen(true);
  };

  const openEditModal = (opp: Opportunity) => {
    setEditingOpp(opp);
    setFormData({
      title: opp.title || '',
      category: opp.category || 'Internships',
      provider: opp.provider || '',
      location: opp.location || '',
      description: opp.description || '',
      eligibility: opp.eligibility ? opp.eligibility.join('\n') : '',
      deadline: opp.deadline || '',
      apply_link: opp.apply_link || opp.applyLink || ''
    });
    setIsModalOpen(true);
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to delete this opportunity?')) return;
    
    setIsDeleting(id);
    const success = await deleteOpportunity(id);
    if (success) {
      setOpportunities(prev => prev.filter(o => o.id !== id));
      router.refresh();
    } else {
      alert('Failed to delete opportunity');
    }
    setIsDeleting(null);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    const payload: Partial<Opportunity> = {
      title: formData.title,
      category: formData.category,
      provider: formData.provider,
      location: formData.location || null,
      description: formData.description || null,
      eligibility: formData.eligibility ? formData.eligibility.split('\n').filter(Boolean) : null,
      deadline: formData.deadline || null,
      apply_link: formData.apply_link || null,
    };

    let success = false;
    if (editingOpp) {
      success = await updateOpportunity(editingOpp.id, payload);
    } else {
      success = await addOpportunity(payload);
    }

    if (success) {
      setIsModalOpen(false);
      // Refresh the page to get the latest data from server
      router.refresh();
      // Optimistically update local state for immediate feedback
      if (editingOpp) {
        setOpportunities(prev => prev.map(o => o.id === editingOpp.id ? { ...o, ...payload } as Opportunity : o));
      } else {
        // For add, we just reload the page to get the new ID
        window.location.reload();
      }
    } else {
      alert('Failed to save opportunity');
    }
    
    setIsSubmitting(false);
  };

  return (
    <div className="space-y-8">
      {/* Stats Cards */}
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        <div className="bg-white rounded-3xl p-6 shadow-sm border border-slate-100 flex items-center gap-4">
          <div className="h-14 w-14 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center">
            <Briefcase className="h-7 w-7" />
          </div>
          <div>
            <p className="text-sm font-bold text-slate-500 uppercase tracking-wider">Total</p>
            <p className="text-3xl font-bold text-slate-900 font-poppins">{stats.total}</p>
          </div>
        </div>
        <div className="bg-white rounded-3xl p-6 shadow-sm border border-slate-100 flex items-center gap-4">
          <div className="h-14 w-14 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center">
            <GraduationCap className="h-7 w-7" />
          </div>
          <div>
            <p className="text-sm font-bold text-slate-500 uppercase tracking-wider">Internships</p>
            <p className="text-3xl font-bold text-slate-900 font-poppins">{stats.internships}</p>
          </div>
        </div>
        <div className="bg-white rounded-3xl p-6 shadow-sm border border-slate-100 flex items-center gap-4">
          <div className="h-14 w-14 rounded-2xl bg-purple-50 text-purple-600 flex items-center justify-center">
            <Award className="h-7 w-7" />
          </div>
          <div>
            <p className="text-sm font-bold text-slate-500 uppercase tracking-wider">Jobs</p>
            <p className="text-3xl font-bold text-slate-900 font-poppins">{stats.jobs}</p>
          </div>
        </div>
        <div className="bg-white rounded-3xl p-6 shadow-sm border border-slate-100 flex items-center gap-4">
          <div className="h-14 w-14 rounded-2xl bg-orange-50 text-orange-600 flex items-center justify-center">
            <Building2 className="h-7 w-7" />
          </div>
          <div>
            <p className="text-sm font-bold text-slate-500 uppercase tracking-wider">Schemes</p>
            <p className="text-3xl font-bold text-slate-900 font-poppins">{stats.schemes}</p>
          </div>
        </div>
      </div>

      {/* Table Actions */}
      <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
        <div className="relative w-full sm:max-w-md">
          <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-4">
            <Search className="h-5 w-5 text-slate-400" />
          </div>
          <input
            type="text"
            placeholder="Search opportunities..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="block w-full rounded-full border-0 py-3 pl-11 pr-4 text-slate-900 shadow-sm ring-1 ring-inset ring-slate-200 placeholder:text-slate-400 focus:ring-2 focus:ring-inset focus:ring-blue-600 sm:text-sm sm:leading-6 bg-white font-medium"
          />
        </div>
        <button
          onClick={openAddModal}
          className="flex w-full sm:w-auto items-center justify-center gap-2 rounded-full bg-blue-600 px-6 py-3 text-sm font-bold text-white shadow-md hover:bg-blue-700 hover:shadow-lg transition-all"
        >
          <Plus className="h-5 w-5" />
          Add Opportunity
        </button>
      </div>

      {/* Table */}
      <div className="bg-white rounded-3xl shadow-sm border border-slate-100 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-slate-200">
            <thead className="bg-slate-50">
              <tr>
                <th scope="col" className="px-6 py-4 text-left text-xs font-bold text-slate-500 uppercase tracking-wider">Title</th>
                <th scope="col" className="px-6 py-4 text-left text-xs font-bold text-slate-500 uppercase tracking-wider">Provider</th>
                <th scope="col" className="px-6 py-4 text-left text-xs font-bold text-slate-500 uppercase tracking-wider">Category</th>
                <th scope="col" className="px-6 py-4 text-left text-xs font-bold text-slate-500 uppercase tracking-wider">Deadline</th>
                <th scope="col" className="px-6 py-4 text-right text-xs font-bold text-slate-500 uppercase tracking-wider">Actions</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-slate-200">
              {filteredOpps.length === 0 ? (
                <tr>
                  <td colSpan={5} className="px-6 py-12 text-center text-slate-500 font-medium">
                    No opportunities found.
                  </td>
                </tr>
              ) : (
                filteredOpps.map((opp) => (
                  <tr key={opp.id} className="hover:bg-slate-50 transition-colors">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm font-bold text-slate-900">{opp.title}</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm font-medium text-slate-600">{opp.provider}</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className="inline-flex items-center rounded-full bg-blue-50 px-2.5 py-0.5 text-xs font-semibold text-blue-700">
                        {opp.category}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-500 font-medium">
                      {opp.deadline || 'N/A'}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                      <button
                        onClick={() => openEditModal(opp)}
                        className="text-blue-600 hover:text-blue-900 bg-blue-50 hover:bg-blue-100 p-2 rounded-lg transition-colors mr-2"
                        title="Edit"
                      >
                        <Edit2 className="h-4 w-4" />
                      </button>
                      <button
                        onClick={() => handleDelete(opp.id)}
                        disabled={isDeleting === opp.id}
                        className="text-red-600 hover:text-red-900 bg-red-50 hover:bg-red-100 p-2 rounded-lg transition-colors disabled:opacity-50"
                        title="Delete"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add/Edit Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6">
          <div className="absolute inset-0 bg-slate-900/50 backdrop-blur-sm" onClick={() => setIsModalOpen(false)}></div>
          <div className="relative bg-white rounded-3xl shadow-2xl w-full max-w-2xl max-h-[90vh] flex flex-col overflow-hidden">
            <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100">
              <h2 className="text-2xl font-bold text-slate-900 font-poppins">
                {editingOpp ? 'Edit Opportunity' : 'Add Opportunity'}
              </h2>
              <button onClick={() => setIsModalOpen(false)} className="p-2 text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded-full transition-colors">
                <X className="h-6 w-6" />
              </button>
            </div>
            
            <div className="overflow-y-auto p-6 flex-1">
              <form id="opp-form" onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                  <div className="sm:col-span-2">
                    <label htmlFor="title" className="block text-sm font-bold text-slate-700 mb-1">Title *</label>
                    <input
                      type="text"
                      id="title"
                      required
                      value={formData.title}
                      onChange={(e) => setFormData({...formData, title: e.target.value})}
                      className="block w-full rounded-xl border-0 py-2.5 px-4 text-slate-900 shadow-sm ring-1 ring-inset ring-slate-200 focus:ring-2 focus:ring-inset focus:ring-blue-600 sm:text-sm sm:leading-6 font-medium"
                    />
                  </div>
                  
                  <div>
                    <label htmlFor="category" className="block text-sm font-bold text-slate-700 mb-1">Category *</label>
                    <select
                      id="category"
                      required
                      value={formData.category}
                      onChange={(e) => setFormData({...formData, category: e.target.value})}
                      className="block w-full rounded-xl border-0 py-2.5 px-4 text-slate-900 shadow-sm ring-1 ring-inset ring-slate-200 focus:ring-2 focus:ring-inset focus:ring-blue-600 sm:text-sm sm:leading-6 font-medium bg-white"
                    >
                      <option value="Internships">Internships</option>
                      <option value="Jobs">Jobs</option>
                      <option value="Government Schemes">Government Schemes</option>
                      <option value="Scholarships">Scholarships</option>
                      <option value="Hackathons">Hackathons</option>
                      <option value="Free Certifications">Free Certifications</option>
                    </select>
                  </div>

                  <div>
                    <label htmlFor="provider" className="block text-sm font-bold text-slate-700 mb-1">Provider *</label>
                    <input
                      type="text"
                      id="provider"
                      required
                      value={formData.provider}
                      onChange={(e) => setFormData({...formData, provider: e.target.value})}
                      className="block w-full rounded-xl border-0 py-2.5 px-4 text-slate-900 shadow-sm ring-1 ring-inset ring-slate-200 focus:ring-2 focus:ring-inset focus:ring-blue-600 sm:text-sm sm:leading-6 font-medium"
                    />
                  </div>

                  <div>
                    <label htmlFor="location" className="block text-sm font-bold text-slate-700 mb-1">Location</label>
                    <input
                      type="text"
                      id="location"
                      value={formData.location}
                      onChange={(e) => setFormData({...formData, location: e.target.value})}
                      className="block w-full rounded-xl border-0 py-2.5 px-4 text-slate-900 shadow-sm ring-1 ring-inset ring-slate-200 focus:ring-2 focus:ring-inset focus:ring-blue-600 sm:text-sm sm:leading-6 font-medium"
                    />
                  </div>

                  <div>
                    <label htmlFor="deadline" className="block text-sm font-bold text-slate-700 mb-1">Deadline</label>
                    <input
                      type="date"
                      id="deadline"
                      value={formData.deadline}
                      onChange={(e) => setFormData({...formData, deadline: e.target.value})}
                      className="block w-full rounded-xl border-0 py-2.5 px-4 text-slate-900 shadow-sm ring-1 ring-inset ring-slate-200 focus:ring-2 focus:ring-inset focus:ring-blue-600 sm:text-sm sm:leading-6 font-medium"
                    />
                  </div>

                  <div className="sm:col-span-2">
                    <label htmlFor="apply_link" className="block text-sm font-bold text-slate-700 mb-1">Apply Link</label>
                    <input
                      type="url"
                      id="apply_link"
                      value={formData.apply_link}
                      onChange={(e) => setFormData({...formData, apply_link: e.target.value})}
                      className="block w-full rounded-xl border-0 py-2.5 px-4 text-slate-900 shadow-sm ring-1 ring-inset ring-slate-200 focus:ring-2 focus:ring-inset focus:ring-blue-600 sm:text-sm sm:leading-6 font-medium"
                    />
                  </div>

                  <div className="sm:col-span-2">
                    <label htmlFor="description" className="block text-sm font-bold text-slate-700 mb-1">Description</label>
                    <textarea
                      id="description"
                      rows={4}
                      value={formData.description}
                      onChange={(e) => setFormData({...formData, description: e.target.value})}
                      className="block w-full rounded-xl border-0 py-2.5 px-4 text-slate-900 shadow-sm ring-1 ring-inset ring-slate-200 focus:ring-2 focus:ring-inset focus:ring-blue-600 sm:text-sm sm:leading-6 font-medium resize-y"
                    />
                  </div>

                  <div className="sm:col-span-2">
                    <label htmlFor="eligibility" className="block text-sm font-bold text-slate-700 mb-1">Eligibility (One per line)</label>
                    <textarea
                      id="eligibility"
                      rows={3}
                      value={formData.eligibility}
                      onChange={(e) => setFormData({...formData, eligibility: e.target.value})}
                      placeholder="e.g. Must be a college student&#10;Minimum 3.0 GPA"
                      className="block w-full rounded-xl border-0 py-2.5 px-4 text-slate-900 shadow-sm ring-1 ring-inset ring-slate-200 focus:ring-2 focus:ring-inset focus:ring-blue-600 sm:text-sm sm:leading-6 font-medium resize-y"
                    />
                  </div>
                </div>
              </form>
            </div>
            
            <div className="px-6 py-4 border-t border-slate-100 bg-slate-50 flex justify-end gap-3">
              <button
                type="button"
                onClick={() => setIsModalOpen(false)}
                className="rounded-full px-6 py-2.5 text-sm font-bold text-slate-600 hover:bg-slate-200 transition-colors"
                disabled={isSubmitting}
              >
                Cancel
              </button>
              <button
                type="submit"
                form="opp-form"
                disabled={isSubmitting}
                className="rounded-full bg-blue-600 px-6 py-2.5 text-sm font-bold text-white shadow-md hover:bg-blue-700 hover:shadow-lg transition-all disabled:opacity-50 flex items-center gap-2"
              >
                {isSubmitting ? (
                  <>
                    <div className="h-4 w-4 border-2 border-white border-r-transparent rounded-full animate-spin"></div>
                    Saving...
                  </>
                ) : (
                  'Save Opportunity'
                )}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
