'use client';

import { useState, useEffect } from 'react';
import { useAuth } from '@/lib/auth-context';
import { fetchWithAuth } from '@/lib/api-client';

interface Student {
  id: string;
  family_id: string;
  name: string;
  date_of_birth: string | null;
  gender: string | null;
  phone: string | null;
  email: string | null;
  address: string | null;
  notes: string | null;
  created_at: string;
}

interface Family {
  id: string;
  name: string;
}

export default function StudentsPage() {
  const { user, loading } = useAuth();
  const [students, setStudents] = useState<Student[]>([]);
  const [families, setFamilies] = useState<Family[]>([]);
  const [loadingData, setLoadingData] = useState(true);
  const [userRole, setUserRole] = useState<string | null>(null);
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [formData, setFormData] = useState({
    name: '', date_of_birth: '', gender: '', phone: '', email: '', address: '', notes: '', family_id: ''
  });
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  useEffect(() => {
    if (!loading && !user) {
      window.location.href = '/login';
    } else if (!loading && user) {
      fetchUserRole();
      fetchData();
    }
  }, [user, loading]);

  const fetchUserRole = async () => {
    if (!user) return;
    const { supabase } = await import('@/lib/supabase');
    const { data } = await supabase.from('profiles').select('role, family_id').eq('id', user.id).single();
    setUserRole(data?.role || null);
  };

  const fetchData = async () => {
    try {
      const [studentsRes, familiesRes] = await Promise.all([
        fetchWithAuth('/api/students'),
        fetchWithAuth('/api/families')
      ]);
      const studentsData = await studentsRes.json();
      const familiesData = await familiesRes.json();
      if (studentsData.students) setStudents(studentsData.students);
      if (familiesData.families) setFamilies(familiesData.families);
    } catch (err) {
      console.error('Error fetching data:', err);
    } finally {
      setLoadingData(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(''); setSuccess(''); setSaving(true);

    const url = editingId ? `/api/students/${editingId}` : '/api/students';
    const method = editingId ? 'PUT' : 'POST';

    try {
      const res = await fetchWithAuth(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });
      const data = await res.json();
      if (data.success) {
        setSuccess(editingId ? 'Cập nhật thành công!' : 'Thêm học viên thành công!');
        setFormData({ name: '', date_of_birth: '', gender: '', phone: '', email: '', address: '', notes: '', family_id: '' });
        setShowForm(false); setEditingId(null);
        fetchData();
      } else {
        setError(data.error || 'Thất bại');
      }
    } catch {
      setError('Đã xảy ra lỗi');
    } finally {
      setSaving(false);
    }
  };

  const handleEdit = (student: Student) => {
    setFormData({
      name: student.name || '',
      date_of_birth: student.date_of_birth || '',
      gender: student.gender || '',
      phone: student.phone || '',
      email: student.email || '',
      address: student.address || '',
      notes: student.notes || '',
      family_id: student.family_id || ''
    });
    setEditingId(student.id);
    setShowForm(true);
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Bạn có chắc muốn xóa học viên này?')) return;
    try {
      const res = await fetchWithAuth(`/api/students/${id}`, { method: 'DELETE' });
      const data = await res.json();
      if (data.success) {
        setSuccess('Xóa thành công!');
        fetchData();
      } else {
        setError(data.error || 'Xóa thất bại');
      }
    } catch {
      setError('Đã xảy ra lỗi');
    }
  };

  const filteredStudents = students.filter(s => 
    s.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    s.email?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    s.phone?.includes(searchTerm)
  );

  if (loading || loadingData) return <div className="min-h-screen flex items-center justify-center"><div className="text-gray-600">Đang tải...</div></div>;
  if (!user) return null;
  if (userRole !== 'admin' && userRole !== 'gia_dinh_chia_se') return <div className="min-h-screen flex items-center justify-center"><div className="text-red-600">Bạn không có quyền</div></div>;

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white shadow">
        <div className="max-w-7xl mx-auto py-6 px-4 sm:px-6 lg:px-8 flex justify-between items-center">
          <h1 className="text-3xl font-bold text-gray-900">Quản lý Học viên</h1>
          <button onClick={() => { setShowForm(!showForm); setEditingId(null); setFormData({...formData, family_id: families[0]?.id || ''}); }} className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700">
            {showForm ? 'Hủy' : 'Thêm Học viên'}
          </button>
        </div>
      </header>

      <main className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
        <div className="px-4 py-6 sm:px-0">
          {success && <div className="mb-4 bg-green-50 border border-green-200 text-green-700 px-4 py-3 rounded">{success}</div>}
          {error && <div className="mb-4 bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded">{error}</div>}

          {showForm && (
            <div className="bg-white shadow rounded-lg mb-6 p-6">
              <h2 className="text-lg font-medium mb-4">{editingId ? 'Sửa Học viên' : 'Thêm Học viên mới'}</h2>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700">Tên *</label>
                    <input type="text" required maxLength={100} value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} className="mt-1 block w-full px-3 py-2 border rounded-md" />
                  </div>
                  {userRole === 'admin' && (
                    <div>
                      <label className="block text-sm font-medium text-gray-700">Gia đình</label>
                      <select value={formData.family_id} onChange={e => setFormData({...formData, family_id: e.target.value})} className="mt-1 block w-full px-3 py-2 border rounded-md">
                        <option value="">Chọn gia đình</option>
                        {families.map(f => <option key={f.id} value={f.id}>{f.name}</option>)}
                      </select>
                    </div>
                  )}
                  <div>
                    <label className="block text-sm font-medium text-gray-700">Ngày sinh</label>
                    <input type="date" value={formData.date_of_birth} onChange={e => setFormData({...formData, date_of_birth: e.target.value})} className="mt-1 block w-full px-3 py-2 border rounded-md" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700">Giới tính</label>
                    <select value={formData.gender} onChange={e => setFormData({...formData, gender: e.target.value})} className="mt-1 block w-full px-3 py-2 border rounded-md">
                      <option value="">Chọn</option>
                      <option value="Nam">Nam</option>
                      <option value="Nữ">Nữ</option>
                      <option value="Khác">Khác</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700">Điện thoại</label>
                    <input type="text" maxLength={20} value={formData.phone} onChange={e => setFormData({...formData, phone: e.target.value})} className="mt-1 block w-full px-3 py-2 border rounded-md" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700">Email</label>
                    <input type="email" value={formData.email} onChange={e => setFormData({...formData, email: e.target.value})} className="mt-1 block w-full px-3 py-2 border rounded-md" />
                  </div>
                  <div className="md:col-span-2">
                    <label className="block text-sm font-medium text-gray-700">Địa chỉ</label>
                    <input type="text" maxLength={200} value={formData.address} onChange={e => setFormData({...formData, address: e.target.value})} className="mt-1 block w-full px-3 py-2 border rounded-md" />
                  </div>
                  <div className="md:col-span-2">
                    <label className="block text-sm font-medium text-gray-700">Ghi chú</label>
                    <textarea maxLength={500} value={formData.notes} onChange={e => setFormData({...formData, notes: e.target.value})} className="mt-1 block w-full px-3 py-2 border rounded-md" rows={2} />
                  </div>
                </div>
                <button type="submit" disabled={saving} className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 disabled:opacity-50">{saving ? 'Đang lưu...' : 'Lưu'}</button>
              </form>
            </div>
          )}

          <div className="bg-white shadow rounded-lg mb-4 p-4">
            <input type="text" placeholder="Tìm kiếm học viên..." value={searchTerm} onChange={e => setSearchTerm(e.target.value)} className="w-full px-3 py-2 border rounded-md" />
          </div>

          <div className="bg-white shadow rounded-lg">
            <div className="px-4 py-5 sm:p-6">
              <h3 className="text-lg font-medium text-gray-900 mb-4">Danh sách Học viên ({filteredStudents.length})</h3>
              {filteredStudents.length === 0 ? (
                <p className="text-gray-500">Chưa có học viên nào.</p>
              ) : (
                <div className="overflow-x-auto">
                  <table className="min-w-full divide-y divide-gray-200">
                    <thead className="bg-gray-50">
                      <tr>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Tên</th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Ngày sinh</th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Giới tính</th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Điện thoại</th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Email</th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Thao tác</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-200">
                      {filteredStudents.map(s => (
                        <tr key={s.id}>
                          <td className="px-6 py-4 whitespace-nowrap">{s.name}</td>
                          <td className="px-6 py-4 whitespace-nowrap">{s.date_of_birth || '-'}</td>
                          <td className="px-6 py-4 whitespace-nowrap">{s.gender || '-'}</td>
                          <td className="px-6 py-4 whitespace-nowrap">{s.phone || '-'}</td>
                          <td className="px-6 py-4 whitespace-nowrap">{s.email || '-'}</td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <button onClick={() => handleEdit(s)} className="text-blue-600 hover:text-blue-800 mr-3">Sửa</button>
                            <button onClick={() => handleDelete(s.id)} className="text-red-600 hover:text-red-800">Xóa</button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}