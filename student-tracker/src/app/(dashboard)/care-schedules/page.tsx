'use client';

import { useState, useEffect } from 'react';
import { useAuth } from '@/lib/auth-context';
import { fetchWithAuth } from '@/lib/api-client';

interface CareSchedule { id: string; student_id: string; caregiver_id: string; scheduled_at: string; duration_minutes: number; care_type: string; notes: string; status: string; student?: { name: string }; caregiver?: { email: string }; }

export default function CareSchedulesPage() {
  const { user, loading } = useAuth();
  const [schedules, setSchedules] = useState<CareSchedule[]>([]);
  const [loadingData, setLoadingData] = useState(true);
  const [userRole, setUserRole] = useState<string | null>(null);
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({ student_id: '', caregiver_id: '', scheduled_at: '', duration_minutes: 60, care_type: '', notes: '' });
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
      const res = await fetchWithAuth('/api/care-schedules');
      const data = await res.json();
      if (data.schedules) setSchedules(data.schedules);
      else console.error('No schedules data:', data);
    } catch (err) { 
      console.error('Error fetching care schedules:', err); 
    } finally { 
      setLoadingData(false); 
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(''); setSuccess(''); setSaving(true);
    try {
      const res = await fetchWithAuth('/api/care-schedules', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(formData) });
      const data = await res.json();
      if (data.success) { setSuccess('Tạo lịch chăm sóc thành công!'); setFormData({ student_id: '', caregiver_id: '', scheduled_at: '', duration_minutes: 60, care_type: '', notes: '' }); setShowForm(false); fetchData(); }
      else setError(data.error || 'Thất bại');
    } catch { setError('Lỗi'); }
    finally { setSaving(false); }
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Hủy lịch chăm sóc?')) return;
    try {
      const res = await fetch(`/api/care-schedules?id=${id}`, { method: 'DELETE' });
      const data = await res.json();
      if (data.success) { setSuccess('Hủy thành công!'); fetchData(); }
      else setError(data.error);
    } catch { setError('Lỗi'); }
  };

  if (loading || loadingData) return <div className="min-h-screen flex items-center justify-center"><div className="text-gray-600">Đang tải...</div></div>;
  if (!user || (userRole !== 'admin' && userRole !== 'gia_dinh_chia_se' && userRole !== 'kip_cham_soc')) return <div className="min-h-screen flex items-center justify-center"><div className="text-red-600">Không có quyền</div></div>;

  const canManage = userRole === 'admin' || userRole === 'gia_dinh_chia_se';

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white shadow">
        <div className="max-w-7xl mx-auto py-6 px-4 flex justify-between items-center">
          <h1 className="text-3xl font-bold text-gray-900">Lịch chăm sóc</h1>
          {canManage && <button onClick={() => setShowForm(!showForm)} className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700">{showForm ? 'Hủy' : '+ Tạo lịch'}</button>}
        </div>
      </header>
      <main className="max-w-7xl mx-auto py-6 px-4">
        {success && <div className="mb-4 bg-green-50 border border-green-200 text-green-700 px-4 py-3 rounded">{success}</div>}
        {error && <div className="mb-4 bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded">{error}</div>}

        {showForm && canManage && (
          <div className="bg-white shadow rounded-lg mb-6 p-6">
            <h2 className="text-lg font-medium mb-4">Tạo lịch chăm sóc</h2>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div><label className="block text-sm font-medium">Ngày giờ *</label><input type="datetime-local" required value={formData.scheduled_at} onChange={e => setFormData({...formData, scheduled_at: e.target.value})} className="mt-1 w-full px-3 py-2 border rounded" /></div>
                <div><label className="block text-sm font-medium">Thời lượng (phút)</label><input type="number" value={formData.duration_minutes} onChange={e => setFormData({...formData, duration_minutes: parseInt(e.target.value)})} className="mt-1 w-full px-3 py-2 border rounded" /></div>
                <div><label className="block text-sm font-medium">Loại chăm sóc</label><input type="text" value={formData.care_type} onChange={e => setFormData({...formData, care_type: e.target.value})} className="mt-1 w-full px-3 py-2 border rounded" /></div>
              </div>
              <div><label className="block text-sm font-medium">Ghi chú</label><textarea value={formData.notes} onChange={e => setFormData({...formData, notes: e.target.value})} className="mt-1 w-full px-3 py-2 border rounded" rows={2} /></div>
              <button type="submit" disabled={saving} className="px-4 py-2 bg-blue-600 text-white rounded disabled:opacity-50">{saving ? 'Đang lưu...' : 'Lưu'}</button>
            </form>
          </div>
        )}

        <div className="bg-white shadow rounded-lg">
          <div className="px-4 py-5 sm:p-6">
            <h3 className="text-lg font-medium text-gray-900 mb-4">Danh sách lịch chăm sóc ({schedules.length})</h3>
            {schedules.length === 0 ? <p className="text-gray-500">Chưa có lịch nào.</p> : (
              <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gray-50"><tr><th className="px-4 py-3 text-left text-xs font-medium text-gray-500">Học viên</th><th className="px-4 py-3 text-left text-xs font-medium text-gray-500">Ngày giờ</th><th className="px-4 py-3 text-left text-xs font-medium text-gray-500">Loại</th><th className="px-4 py-3 text-left text-xs font-medium text-gray-500">Trạng thái</th>{canManage && <th className="px-4 py-3 text-left text-xs font-medium text-gray-500">Thao tác</th>}</tr></thead>
                <tbody className="divide-y">
                  {schedules.map(s => (
                    <tr key={s.id}>
                      <td className="px-4 py-3">{s.student?.name || '-'}</td>
                      <td className="px-4 py-3">{s.scheduled_at ? new Date(s.scheduled_at).toLocaleString('vi-VN') : '-'}</td>
                      <td className="px-4 py-3">{s.care_type || '-'}</td>
                      <td className="px-4 py-3"><span className={`px-2 py-1 rounded text-xs ${s.status === 'scheduled' ? 'bg-green-100 text-green-800' : 'bg-gray-100'}`}>{s.status}</span></td>
                      {canManage && <td className="px-4 py-3"><button onClick={() => handleDelete(s.id)} className="text-red-600 hover:text-red-800 text-sm">Hủy</button></td>}
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}