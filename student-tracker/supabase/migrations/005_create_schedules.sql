-- Create schedules table for Epic 4: Session Scheduling
-- Run this in Supabase SQL Editor

-- Schedules table
CREATE TABLE IF NOT EXISTS schedules (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  family_id UUID REFERENCES families(id),
  group_id UUID REFERENCES groups(id),
  program_id UUID REFERENCES programs(id),
  topic_id UUID REFERENCES topics(id),
  scheduled_at TIMESTAMP WITH TIME ZONE NOT NULL,
  duration_minutes INTEGER DEFAULT 60,
  location TEXT,
  notes TEXT,
  status TEXT DEFAULT 'scheduled',
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  is_deleted BOOLEAN DEFAULT FALSE
);

-- Schedule sharers (assigned share providers)
CREATE TABLE IF NOT EXISTS schedule_shares (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  schedule_id UUID REFERENCES schedules(id) ON DELETE CASCADE,
  user_id UUID REFERENCES profiles(id),
  assigned_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  UNIQUE(schedule_id, user_id)
);

-- Enable RLS
ALTER TABLE schedules ENABLE ROW LEVEL SECURITY;
ALTER TABLE schedule_shares ENABLE ROW LEVEL SECURITY;

-- RLS Policies
CREATE POLICY "admin_full_access_schedules" ON schedules FOR ALL USING (auth.jwt() ->> 'role' = 'admin');
CREATE POLICY "family_manage_schedules" ON schedules FOR ALL USING (family_id IN (SELECT family_id FROM profiles WHERE id = auth.uid()));
CREATE POLICY "nguoi_chia_se_read_schedules" ON schedules FOR SELECT USING (id IN (SELECT schedule_id FROM schedule_shares WHERE user_id = auth.uid()));

CREATE POLICY "admin_manage_shares" ON schedule_shares FOR ALL USING (auth.jwt() ->> 'role' = 'admin');
CREATE POLICY "family_manage_shares" ON schedule_shares FOR ALL USING (EXISTS (SELECT 1 FROM schedules s JOIN profiles p ON s.family_id = p.family_id WHERE s.id = schedule_id AND p.id = auth.uid()));

-- Triggers
CREATE TRIGGER update_schedules_updated_at BEFORE UPDATE ON schedules FOR EACH ROW EXECUTE FUNCTION update_updated_at();