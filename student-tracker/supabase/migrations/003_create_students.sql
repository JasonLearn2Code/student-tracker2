-- Create students table for Epic 2: Family & Student Management
-- Run this in Supabase SQL Editor

CREATE TABLE IF NOT EXISTS students (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  family_id UUID REFERENCES families(id),
  name TEXT NOT NULL,
  date_of_birth DATE,
  gender TEXT,
  phone TEXT,
  email TEXT,
  address TEXT,
  notes TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  is_deleted BOOLEAN DEFAULT FALSE
);

-- Enable RLS
ALTER TABLE students ENABLE ROW LEVEL SECURITY;

-- RLS Policies

-- Admin: Full access
CREATE POLICY "admin_full_access_students" ON students
FOR ALL
USING (auth.jwt() ->> 'role' = 'admin');

-- Family members can read their family's students
CREATE POLICY "family_read_students" ON students
FOR SELECT
USING (
  family_id IN (
    SELECT family_id FROM profiles 
    WHERE id = auth.uid() AND family_id IS NOT NULL
  )
);

-- Family members can insert/update their family's students
CREATE POLICY "family_manage_students" ON students
FOR ALL
USING (
  family_id IN (
    SELECT family_id FROM profiles 
    WHERE id = auth.uid() AND family_id IS NOT NULL
  )
);

-- Create updated_at trigger
CREATE TRIGGER update_students_updated_at
  BEFORE UPDATE ON students
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at();