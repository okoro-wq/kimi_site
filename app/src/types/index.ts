// User types
export interface User {
  id: string;
  email: string;
  full_name: string | null;
  created_at: string;
  updated_at: string;
  is_active: boolean;
  has_access: boolean;
}

// Lead types
export interface Lead {
  id: string;
  form_id: string;
  user_id: string;
  full_name: string;
  email: string;
  phone: string | null;
  property_interest: string;
  budget_range: string;
  message: string | null;
  is_read: boolean;
  created_at: string;
}

// Form types
export interface Form {
  id: string;
  user_id: string;
  title: string;
  slug: string;
  is_active: boolean;
  created_at: string;
  updated_at: string;
}

// Waitlist types
export interface WaitlistEntry {
  id: string;
  email: string;
  full_name: string | null;
  company: string | null;
  created_at: string;
  converted_to_user: boolean;
}

// Dashboard stats
export interface DashboardStats {
  totalLeads: number;
  newLeads: number;
  monthlyLeads: number;
}

// Property interest options
export const PROPERTY_INTERESTS = [
  { value: 'buying', label: 'Buying a home' },
  { value: 'selling', label: 'Selling a home' },
  { value: 'renting', label: 'Renting' },
  { value: 'investment', label: 'Investment property' },
  { value: 'general', label: 'General inquiry' },
] as const;

// Budget range options
export const BUDGET_RANGES = [
  { value: 'under-250k', label: 'Under $250k' },
  { value: '250k-500k', label: '$250k - $500k' },
  { value: '500k-1m', label: '$500k - $1M' },
  { value: '1m-2m', label: '$1M - $2M' },
  { value: '2m-plus', label: '$2M+' },
  { value: 'prefer-not', label: 'Prefer not to say' },
] as const;

// Auth context type
export interface AuthContextType {
  user: User | null;
  loading: boolean;
  signIn: (email: string, password: string) => Promise<void>;
  signUp: (email: string, password: string, fullName: string) => Promise<void>;
  signOut: () => Promise<void>;
}
