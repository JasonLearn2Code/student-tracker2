-- Create families table for Epic 2: Family & Student Management
-- Run this in Supabase SQL Editor

CREATE TABLE IF NOT EXISTS families (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  description TEXT,
  phone TEXT,
  address TEXT,
  created_by UUID REFERENCES auth.users(id),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  is_deleted BOOLEAN DEFAULT FALSE
);

-- Enable RLS
ALTER TABLE families ENABLE ROW LEVEL SECURITY;

-- RLS Policies

-- Admin: Full access
CREATE POLICY "admin_full_access_families" ON families
FOR ALL
USING (
  auth.jwt() ->> 'role' = 'admin'
);

-- Users can read families they belong to
CREATE POLICY "users_read_families" ON families
FOR SELECT
USING (
  id IN (
    SELECT family_id FROM profiles 
    WHERE id = auth.uid() AND family_id IS NOT NULL
  )
);

-- Create function to update updated_at
CREATE OR REPLACE FUNCTION update_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER update_families_updated_at
  BEFORE UPDATE ON families
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at();