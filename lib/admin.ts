import { supabase } from './supabase';
import { Opportunity } from '@/types/opportunity';

const isConfigured = process.env.NEXT_PUBLIC_SUPABASE_URL && process.env.NEXT_PUBLIC_SUPABASE_URL !== 'https://placeholder.supabase.co';

export async function getAdminOpportunities(): Promise<Opportunity[]> {
  if (!isConfigured) return [];
  
  try {
    const { data, error } = await supabase
      .from('opportunities')
      .select('*')
      .order('created_at', { ascending: false });

    if (error) {
      console.error('Error fetching admin opportunities:', error);
      return [];
    }

    return data as Opportunity[] || [];
  } catch (error) {
    console.error('Unexpected error fetching admin opportunities:', error);
    return [];
  }
}

export async function addOpportunity(opp: Partial<Opportunity>): Promise<boolean> {
  if (!isConfigured) return false;

  try {
    const { error } = await supabase
      .from('opportunities')
      .insert([opp]);

    if (error) {
      console.error('Error adding opportunity:', error);
      return false;
    }

    return true;
  } catch (error) {
    console.error('Unexpected error adding opportunity:', error);
    return false;
  }
}

export async function updateOpportunity(id: string, opp: Partial<Opportunity>): Promise<boolean> {
  if (!isConfigured) return false;

  try {
    const { error } = await supabase
      .from('opportunities')
      .update(opp)
      .eq('id', id);

    if (error) {
      console.error('Error updating opportunity:', error);
      return false;
    }

    return true;
  } catch (error) {
    console.error('Unexpected error updating opportunity:', error);
    return false;
  }
}

export async function deleteOpportunity(id: string): Promise<boolean> {
  if (!isConfigured) return false;

  try {
    const { error } = await supabase
      .from('opportunities')
      .delete()
      .eq('id', id);

    if (error) {
      console.error('Error deleting opportunity:', error);
      return false;
    }

    return true;
  } catch (error) {
    console.error('Unexpected error deleting opportunity:', error);
    return false;
  }
}
