'use client';

import { useState, useEffect } from 'react';
import { useAuth } from '@/lib/auth-context';
import { fetchWithAuth } from '@/lib/api-client';

interface Program { id: string; name: string; description: string | null; family_id: string; }
interface Topic { id: string; program_id: string; title: string; description: string | null; order_index: number; }
interface Group { id: string; name: string; description: string | null; }
interface Student { id: string; name: string; }
interface StudentGroup { id: string; student_id: string; group_id: string; student?: { name: string }; group?: { name: string }; }

export default function ProgramsPage() {
  const { user, loading } = useAuth();
  const [activeTab, setActiveTab] = useState<'programs' | 'groups'>('programs');
  const [programs, setPrograms] = useState<Program[]>([]);
  const [topics, setTopics] = useState<Topic[]>([]);
  const [groups, setGroups] = useState<Group[]>([]);
  const [studentGroups, setStudentGroups] = useState<StudentGroup[]>([]);
  const [students, setStudents] = useState<Student[]>([]);
  const [loadingData, setLoadingData] = useState(true);
  const [userRole, setUserRole] = useState<string | null>(null);
  const [showForm, setShowForm] = useState(false);
  const [selectedProgram, setSelectedProgram] = useState<string | null>(null);
  const [formData, setFormData] = useState({ name: '', description: '', program_id: '', group_id: '', student_id: '' });
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  useEffect(() => {
    if (!loading && !user) window.location.href = '/login';
    else if (!loading && user) { fetchUserRole(); fetchData(); }
  }, [user, loading]);

  const fetchUserRole = async () => {
    const { supabase } = await import('@/lib/supabase');
    const { data } = await supabase.from('profiles').select('role').eq('id', user?.id).single();
    setUserRole(data?.role || null);
  };

  const fetchData = async () => {
    try {
      const [progRes, grpRes, stdRes, sgRes] = await Promise.all([
        fetchWithAuth('/api/programs?type=programs'),
        fetchWithAuth('/api/programs?type=groups'),
        fetchWithAuth('/api/students'),
        fetchWithAuth('/api/programs?type=student_groups')
      ]);
      const progData = await progRes.json();
      const grpData = await grpRes.json();
      const stdData = await stdRes.json();
      const sgData = await sgRes.json();
      if (progData.programs) setPrograms(progData.programs);
      if (grpData.groups) setGroups(grpData.groups);
      if (stdData.students) setStudents(stdData.students);
      if (sgData.student_groups) setStudentGroups(sgData.student_groups);
    } catch (err) { console.error(err); }
    finally { setLoadingData(false); }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(''); setSuccess(''); setSaving(true);
    try {
      const res = await fetchWithAuth('/api/programs', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ type: activeTab === 'programs' ? 'program' : 'group', ...formData })
      });
      const data = await res.json();
      if (data.success) {
        setSuccess(activeTab === 'programs' ? 'Tạo chương trình thành công!' : 'Tạo nhóm thành công!');
        setFormData({ name: '', description: '', program_id: '', group_id: '', student_id: '' });
        setShowForm(false);
        fetchData();
      } else setError(data.error || 'Thất bại');
    } catch { setError('Lỗi'); }
    finally { setSaving(false); }
  };

  const handleAddTopic = async () => {
    if (!selectedProgram || !formData.name) return;
    setSaving(true);
    try {
      const res = await fetchWithAuth('/api/programs', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ type: 'topic', program_id: selectedProgram, title: formData.name, description: formData.description })
      });
      const data = await res.json();
      if (data.success) { setSuccess('Thêm chủ đề thành công!'); fetchData(); }
      else setError(data.error);
    } catch { setError('Lỗi'); }
    setSaving(false);
  };

  const handleAssignStudent = async () => {
    if (!formData.student_id || !formData.group_id) return;
    setSaving(true);
    try {
      const res = await fetchWithAuth('/api/programs', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ type: 'assign', student_id: formData.student_id, group_id: formData.group_id })
      });
      const data = await res.json();
      if (data.success) { setSuccess('Gán học viên thành công!'); fetchData(); }
      else setError(data.error);
    } catch { setError('Lỗi'); }
    setSaving(false);
  };

  const loadTopics = (programId: string) => {
    setSelectedProgram(programId);
    fetch(`/api/programs?type=topics&program_id=${programId}`).then(r => r.json()).then(d => setTopics(d.topics || []));
  };

  if (loading || loadingData) return <div className="min-h-screen flex items-center justify-center"><div className="text-gray-600">Đang tải...</div></div>;
  if (!user || (userRole !== 'admin' && userRole !== 'gia_dinh_chia_se')) return <div className="min-h-screen flex items-center justify-center"><div className="text-red-600">Không có quyền</div></div>;

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white shadow">
        <div className="max-w-7xl mx-auto py-6 px-4"><h1 className="text-3xl font-bold text-gray-900">Quản lý Chương trình & Nhóm</h1></div>
      </header>
      <main className="max-w-7xl mx-auto py-6 px-4">
        <div className="mb-4 flex gap-2">
          <button onClick={() => { setActiveTab('programs'); setShowForm(false); }} className={`px-4 py-2 rounded ${activeTab === 'programs' ? 'bg-blue-600 text-white' : 'bg-gray-200'}`}>Chương trình</button>
          <button onClick={() => { setActiveTab('groups'); setShowForm(false); }} className={`px-4 py-2 rounded ${activeTab === 'groups' ? 'bg-blue-600 text-white' : 'bg-gray-200'}`}>Nhóm học</button>
          <button onClick={() => setShowForm(true)} className="px-4 py-2 bg-green-600 text-white rounded ml-auto">{activeTab === 'programs' ? '+ Chương trình' : '+ Nhóm'}</button>
        </div>

        {success && <div className="mb-4 bg-green-50 border border-green-200 text-green-700 px-4 py-3 rounded">{success}</div>}
        {error && <div className="mb-4 bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded">{error}</div>}

        {showForm && (
          <div className="bg-white shadow rounded-lg mb-6 p-6">
            <h2 className="text-lg font-medium mb-4">{activeTab === 'programs' ? 'Tạo Chương trình mới' : 'Tạo Nhóm mới'}</h2>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div><label className="block text-sm font-medium">Tên *</label><input type="text" required maxLength={100} value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} className="mt-1 w-full px-3 py-2 border rounded" /></div>
              <div><label className="block text-sm font-medium">Mô tả</label><textarea maxLength={500} value={formData.description} onChange={e => setFormData({...formData, description: e.target.value})} className="mt-1 w-full px-3 py-2 border rounded" rows={2} /></div>
              <button type="submit" disabled={saving} className="px-4 py-2 bg-blue-600 text-white rounded disabled:opacity-50">{saving ? 'Đang lưu...' : 'Lưu'}</button>
            </form>
          </div>
        )}

        {activeTab === 'programs' && (
          <div className="bg-white shadow rounded-lg p-6">
            <h3 className="text-lg font-medium mb-4">Danh sách Chương trình ({programs.length})</h3>
            {programs.length === 0 ? <p className="text-gray-500">Chưa có chương trình nào.</p> : (
              <div className="space-y-4">
                {programs.map(p => (
                  <div key={p.id} className="border rounded p-4">
                    <div className="flex justify-between items-center">
                      <h4 className="font-medium">{p.name}</h4>
                      <button onClick={() => loadTopics(p.id)} className="text-blue-600 text-sm">Quản lý chủ đề</button>
                    </div>
                    {p.description && <p className="text-sm text-gray-500 mt-1">{p.description}</p>}
                    {selectedProgram === p.id && (
                      <div className="mt-4 p-4 bg-gray-50 rounded">
                        <h5 className="text-sm font-medium mb-2">Chủ đề trong chương trình:</h5>
                        <div className="flex gap-2 mb-2">
                          <input type="text" placeholder="Tên chủ đề" value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} className="flex-1 px-2 py-1 border rounded" />
                          <button onClick={handleAddTopic} disabled={saving} className="px-3 py-1 bg-blue-600 text-white rounded text-sm">Thêm</button>
                        </div>
                        <ul className="text-sm space-y-1">{topics.map(t => <li key={t.id}>• {t.title}</li>)}</ul>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {activeTab === 'groups' && (
          <div className="space-y-6">
            <div className="bg-white shadow rounded-lg p-6">
              <h3 className="text-lg font-medium mb-4">Danh sách Nhóm ({groups.length})</h3>
              {groups.length === 0 ? <p className="text-gray-500">Chưa có nhóm nào.</p> : (
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {groups.map(g => <div key={g.id} className="border rounded p-4"><h4 className="font-medium">{g.name}</h4>{g.description && <p className="text-sm text-gray-500 mt-1">{g.description}</p>}</div>)}
                </div>
              )}
            </div>

            <div className="bg-white shadow rounded-lg p-6">
              <h3 className="text-lg font-medium mb-4">Gán học viên vào nhóm</h3>
              <div className="flex gap-4">
                <select value={formData.student_id} onChange={e => setFormData({...formData, student_id: e.target.value})} className="flex-1 px-3 py-2 border rounded">
                  <option value="">Chọn học viên</option>
                  {students.map(s => <option key={s.id} value={s.id}>{s.name}</option>)}
                </select>
                <select value={formData.group_id} onChange={e => setFormData({...formData, group_id: e.target.value})} className="flex-1 px-3 py-2 border rounded">
                  <option value="">Chọn nhóm</option>
                  {groups.map(g => <option key={g.id} value={g.id}>{g.name}</option>)}
                </select>
                <button onClick={handleAssignStudent} disabled={saving || !formData.student_id || !formData.group_id} className="px-4 py-2 bg-blue-600 text-white rounded disabled:opacity-50">Gán</button>
              </div>
              <div className="mt-4">
                <h4 className="text-sm font-medium mb-2">Danh sách gán:</h4>
                <table className="min-w-full divide-y divide-gray-200">
                  <thead className="bg-gray-50"><tr><th className="px-3 py-2 text-left text-xs">Học viên</th><th className="px-3 py-2 text-left text-xs">Nhóm</th></tr></thead>
                  <tbody className="divide-y">{studentGroups.map(sg => <tr key={sg.id}><td className="px-3 py-2">{sg.student?.name || '-'}</td><td className="px-3 py-2">{sg.group?.name || '-'}</td></tr>)}</tbody>
                </table>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}