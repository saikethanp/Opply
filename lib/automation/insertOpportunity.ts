import { supabase } from '@/lib/supabase';

export interface InsertOpportunity {
  title: string;
  category: string;
  provider: string;
  location: string | null;
  description: string | null;
  deadline: string | null;
  apply_link: string;
  source: string;
}

const isConfigured = process.env.NEXT_PUBLIC_SUPABASE_URL && process.env.NEXT_PUBLIC_SUPABASE_URL !== 'https://placeholder.supabase.co';

export async function insertOpportunity(opp: InsertOpportunity) {
  if (!isConfigured) {
    console.log(`[Skip Insert] Supabase not configured. Would have inserted: ${opp.title}`);
    return false;
  }

  try {
    // Check duplicate by title
    const { data: existing, error: checkError } = await supabase
      .from('opportunities')
      .select('id')
      .eq('title', opp.title)
      .single();

    if (checkError && checkError.code !== 'PGRST116') {
      // PGRST116 means no rows returned, which is what we want
      console.error(`[Error] Checking duplicate for "${opp.title}":`, checkError);
      return false;
    }

    if (existing) {
      console.log(`[Duplicate] Opportunity already exists: "${opp.title}"`);
      return false;
    }

    // Insert
    const { error: insertError } = await supabase
      .from('opportunities')
      .insert([opp]);

    if (insertError) {
      console.error(`[Error] Inserting "${opp.title}":`, insertError);
      return false;
    }

    console.log(`[Success] Inserted: "${opp.title}"`);
    return true;
  } catch (error) {
    console.error(`[Unexpected Error] Processing "${opp.title}":`, error);
    return false;
  }
}
