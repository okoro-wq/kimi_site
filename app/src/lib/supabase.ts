import { createClient } from '@supabase/supabase-js';
import type { User, Lead, Form, WaitlistEntry } from '@/types';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || '';
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY || '';

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

// Auth helpers
export async function signIn(email: string, password: string) {
  const { data, error } = await supabase.auth.signInWithPassword({
    email,
    password,
  });
  if (error) throw error;
  return data;
}

export async function signUp(email: string, password: string, fullName: string) {
  const { data, error } = await supabase.auth.signUp({
    email,
    password,
    options: {
      data: {
        full_name: fullName,
      },
    },
  });
  if (error) throw error;
  return data;
}

export async function signOut() {
  const { error } = await supabase.auth.signOut();
  if (error) throw error;
}

export async function getCurrentUser() {
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return null;
  
  const { data, error } = await supabase
    .from('users')
    .select('*')
    .eq('id', user.id)
    .single();
  
  if (error) return null;
  return data as User;
}

// Leads helpers
export async function getLeads(userId: string, search?: string) {
  let query = supabase
    .from('leads')
    .select('*')
    .eq('user_id', userId)
    .order('created_at', { ascending: false });
  
  if (search) {
    query = query.or(`full_name.ilike.%${search}%,email.ilike.%${search}%`);
  }
  
  const { data, error } = await query;
  if (error) throw error;
  return data as Lead[];
}

export async function createLead(lead: Omit<Lead, 'id' | 'created_at' | 'is_read'>) {
  const { data, error } = await supabase
    .from('leads')
    .insert(lead)
    .select()
    .single();
  
  if (error) throw error;
  return data as Lead;
}

// Forms helpers
export async function getForms(userId: string) {
  const { data, error } = await supabase
    .from('forms')
    .select('*')
    .eq('user_id', userId)
    .order('created_at', { ascending: false });
  
  if (error) throw error;
  return data as Form[];
}

export async function getFormBySlug(slug: string) {
  const { data, error } = await supabase
    .from('forms')
    .select('*, users(email)')
    .eq('slug', slug)
    .eq('is_active', true)
    .single();
  
  if (error) return null;
  return data as Form & { users: { email: string } };
}

export async function createForm(userId: string, title: string) {
  const slug = Math.random().toString(36).substring(2, 15);
  
  const { data, error } = await supabase
    .from('forms')
    .insert({
      user_id: userId,
      title,
      slug,
    })
    .select()
    .single();
  
  if (error) throw error;
  return data as Form;
}

// Waitlist helpers
export async function joinWaitlist(email: string, fullName?: string, company?: string) {
  const { data, error } = await supabase
    .from('waitlist')
    .insert({
      email,
      full_name: fullName || null,
      company: company || null,
    })
    .select()
    .single();
  
  if (error) throw error;
  return data as WaitlistEntry;
}

// Stats helpers
export async function getDashboardStats(userId: string) {
  const { data: allLeads, error } = await supabase
    .from('leads')
    .select('created_at')
    .eq('user_id', userId);
  
  if (error) throw error;
  
  const now = new Date();
  const sevenDaysAgo = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);
  const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1);
  
  const totalLeads = allLeads?.length || 0;
  const newLeads = allLeads?.filter(l => new Date(l.created_at) > sevenDaysAgo).length || 0;
  const monthlyLeads = allLeads?.filter(l => new Date(l.created_at) >= startOfMonth).length || 0;
  
  return {
    totalLeads,
    newLeads,
    monthlyLeads,
  };
}
