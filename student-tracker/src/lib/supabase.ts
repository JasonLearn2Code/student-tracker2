import { createBrowserClient } from '@supabase/ssr';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || '';
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || '';

const validUrl = supabaseUrl && supabaseUrl.startsWith('http')
  ? supabaseUrl
  : 'https://placeholder.supabase.co';

export const supabase = createBrowserClient(
  validUrl,
  supabaseAnonKey || 'placeholder'
);

export const createClient = createBrowserClient;

export type UserRole = 'admin' | 'gia_dinh_chia_se' | 'nguoi_chia_se' | 'kip_cham_soc';

export interface Profile {
  id: string;
  email: string;
  role: UserRole;
  family_id: string | null;
  created_at: string;
  updated_at: string;
}

export interface CreateUserParams {
  email: string;
  role: UserRole;
  family_id?: string;
}