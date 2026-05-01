-- Migration: Create profiles table for user roles
-- Run this in Supabase SQL Editor

-- Create profiles table
CREATE TABLE IF NOT EXISTS profiles (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  email TEXT NOT NULL,
  role TEXT NOT NULL CHECK (role IN ('admin', 'gia_dinh_chia_se', 'nguoi_chia_se', 'kip_cham_soc')),
  family_id UUID,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Enable RLS
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;

-- RLS Policies

-- Admin: Full access to all profiles
CREATE POLICY "admin_full_access_profiles" ON profiles
FOR ALL
USING (
  auth.jwt() ->> 'role' = 'admin'
);

-- Users can read their own profile
CREATE POLICY "users_read_own_profile" ON profiles
FOR SELECT
USING (auth.uid() = id);

-- Create updated_at trigger
CREATE OR REPLACE FUNCTION update_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER update_profiles_updated_at
  BEFORE UPDATE ON profiles
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at();

-- Note: Set up trigger for auth.users to auto-create profile on signup
-- This is handled at application level for now