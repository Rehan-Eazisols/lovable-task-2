import { supabase } from './client';
import type { Database } from './types';

export type LeadInsert = {
  name: string;
  email: string;
  industry: string;
  session_id?: string | null;
};

export async function storeLead(lead: LeadInsert) {
  const { data, error } = await supabase
    .from('leads')
    .insert([
      {
        name: lead.name,
        email: lead.email,
        industry: lead.industry,
        session_id: lead.session_id ?? null,
        submitted_at: new Date().toISOString(),
      },
    ])
    .select();
  return { data, error };
}