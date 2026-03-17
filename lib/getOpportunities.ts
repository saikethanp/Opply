import { supabase } from './supabase';
import { Opportunity } from '@/types/opportunity';

const isConfigured = process.env.NEXT_PUBLIC_SUPABASE_URL && process.env.NEXT_PUBLIC_SUPABASE_URL !== 'https://placeholder.supabase.co';

export async function getAllOpportunities(): Promise<Opportunity[]> {
  if (!isConfigured) return [];
  
  try {
    const { data, error } = await supabase
      .from('opportunities')
      .select('*')
      .order('created_at', { ascending: false });

    if (error) {
      console.error('Error fetching opportunities:', error);
      return [];
    }

    return data as Opportunity[] || [];
  } catch (error) {
    console.error('Unexpected error fetching opportunities:', error);
    return [];
  }
}

export async function getFilteredOpportunities(query?: string, category?: string): Promise<Opportunity[]> {
  if (!isConfigured) return [];

  try {
    let req = supabase
      .from('opportunities')
      .select('*')
      .order('created_at', { ascending: false });

    if (category && category.trim() !== '') {
      req = req.eq('category', category);
    }

    if (query && query.trim() !== '') {
      req = req.or(`title.ilike.%${query}%,description.ilike.%${query}%,provider.ilike.%${query}%`);
    }

    const { data, error } = await req;

    if (error) {
      console.error('Error fetching filtered opportunities:', error);
      return [];
    }

    return data as Opportunity[] || [];
  } catch (error) {
    console.error('Unexpected error fetching filtered opportunities:', error);
    return [];
  }
}

export async function getOpportunitiesByIds(ids: string[]): Promise<Opportunity[]> {
  if (!isConfigured || !ids || ids.length === 0) return [];

  try {
    const { data, error } = await supabase
      .from('opportunities')
      .select('*')
      .in('id', ids)
      .order('created_at', { ascending: false });

    if (error) {
      console.error('Error fetching opportunities by IDs:', error);
      return [];
    }

    return data as Opportunity[] || [];
  } catch (error) {
    console.error('Unexpected error fetching opportunities by IDs:', error);
    return [];
  }
}
