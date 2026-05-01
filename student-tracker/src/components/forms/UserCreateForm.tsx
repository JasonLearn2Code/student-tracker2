'use client';

import { useState, useEffect } from 'react';
import { createClient } from '@supabase/supabase-js';

type UserRole = 'admin' | 'gia_dinh_chia_se' | 'nguoi_chia_se' | 'kip_cham_soc';

interface CreateUserResponse {
  success: boolean;
  user?: {
    id: string;
    email: string;
    role: string;
  };
  temporary_password?: string;
  error?: string;
}

export default function UserCreateForm() {
  const [email, setEmail] = useState('');
  const [role, setRole] = useState<UserRole>('gia_dinh_chia_se');
  const [isLoading, setIsLoading] = useState(false);
  const [message, setMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null);
  const [tempPassword, setTempPassword] = useState<string | null>(null);
  const [sessionToken, setSessionToken] = useState<string | null>(null);

  useEffect(() => {
    const getSession = async () => {
      const { supabase } = await import('@/lib/supabase');
      const { data: { session } } = await supabase.auth.getSession();
      if (session?.access_token) {
        setSessionToken(session.access_token);
      }
    };
    getSession();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setMessage(null);
    setTempPassword(null);

    try {
      const headers: Record<string, string> = {
        'Content-Type': 'application/json',
      };
      
      if (sessionToken) {
        headers['Authorization'] = `Bearer ${sessionToken}`;
      }
      
      const response = await fetch('/api/users', {
        method: 'POST',
        headers,
        body: JSON.stringify({ email, role }),
      });

      const data: CreateUserResponse = await response.json();

      if (response.ok && data.success) {
        setMessage({ type: 'success', text: 'User created successfully!' });
        setTempPassword(data.temporary_password || null);
        setEmail('');
        setRole('gia_dinh_chia_se');
      } else {
        setMessage({ type: 'error', text: data.error || 'Failed to create user' });
      }
    } catch {
      setMessage({ type: 'error', text: 'An error occurred' });
    } finally {
      setIsLoading(false);
    }
  };

  const roleLabels: Record<UserRole, string> = {
    admin: 'Admin',
    gia_dinh_chia_se: 'Gia đình chia sẻ',
    nguoi_chia_se: 'Người chia sẻ',
    kip_cham_soc: 'Kíp chăm sóc',
  };

  return (
    <div className="max-w-md mx-auto p-6 bg-white rounded-lg shadow-md">
      <h2 className="text-2xl font-bold mb-6 text-gray-800">Tạo người dùng mới</h2>
      
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">
            Email
          </label>
          <input
            type="email"
            id="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="user@example.com"
          />
        </div>

        <div>
          <label htmlFor="role" className="block text-sm font-medium text-gray-700 mb-1">
            Vai trò
          </label>
          <select
            id="role"
            value={role}
            onChange={(e) => setRole(e.target.value as UserRole)}
            required
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            {Object.entries(roleLabels).map(([value, label]) => (
              <option key={value} value={value}>
                {label}
              </option>
            ))}
          </select>
        </div>

        <button
          type="submit"
          disabled={isLoading}
          className="w-full bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700 disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors"
        >
          {isLoading ? 'Đang tạo...' : 'Tạo người dùng'}
        </button>
      </form>

      {message && (
        <div
          className={`mt-4 p-3 rounded-md ${
            message.type === 'success'
              ? 'bg-green-100 text-green-800'
              : 'bg-red-100 text-red-800'
          }`}
        >
          {message.text}
        </div>
      )}

      {tempPassword && (
        <div className="mt-4 p-3 bg-yellow-100 text-yellow-800 rounded-md">
          <p className="font-medium">Mật khẩu tạm thời:</p>
          <p className="font-mono text-lg">{tempPassword}</p>
          <p className="text-sm mt-1">Người dùng cần đổi mật khẩu khi đăng nhập lần đầu.</p>
        </div>
      )}
    </div>
  );
}