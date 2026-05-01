-- Epic 7: Attendance & Assessment tables

CREATE TABLE IF NOT EXISTS attendance (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  schedule_id UUID REFERENCES schedules(id),
  student_id UUID REFERENCES students(id),
  status TEXT DEFAULT 'present',
  notes TEXT,
  recorded_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS evaluations (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  student_id UUID REFERENCES students(id),
  evaluator_id UUID REFERENCES profiles(id),
  schedule_id UUID REFERENCES schedules(id),
  rating INTEGER CHECK (rating >= 1 AND rating <= 5),
  comment TEXT,
  evaluated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

ALTER TABLE attendance ENABLE ROW LEVEL SECURITY;
ALTER TABLE evaluations ENABLE ROW LEVEL SECURITY;

CREATE POLICY "family_manage_attendance" ON attendance FOR ALL USING (schedule_id IN (SELECT id FROM schedules WHERE family_id IN (SELECT family_id FROM profiles WHERE id = auth.uid())));
CREATE POLICY "family_manage_evaluations" ON evaluations FOR ALL USING (student_id IN (SELECT id FROM students WHERE family_id IN (SELECT family_id FROM profiles WHERE id = auth.uid())));