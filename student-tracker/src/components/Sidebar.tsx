'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useAuth } from '@/lib/auth-context';

interface SidebarProps {
  isMobile?: boolean;
  mobileOpen?: boolean;
  setMobileOpen?: (open: boolean) => void;
}

interface NavItem {
  href: string;
  label: string;
  icon: string;
  roles?: string[]; // if undefined, show to all
}

const navItems: NavItem[] = [
  { href: '/dashboard', label: 'Dashboard', icon: '📊', roles: ['admin', 'gia_dinh_chia_se', 'nguoi_chia_se', 'kip_cham_soc'] },
  { href: '/families', label: 'Gia đình', icon: '🏠', roles: ['admin'] },
  { href: '/students', label: 'Học viên', icon: '👨‍🎓', roles: ['admin', 'gia_dinh_chia_se', 'nguoi_chia_se', 'kip_cham_soc'] },
  { href: '/programs', label: 'Chương trình & Nhóm', icon: '📚', roles: ['admin', 'gia_dinh_chia_se'] },
  { href: '/schedules', label: 'Lịch học', icon: '📅', roles: ['admin', 'gia_dinh_chia_se', 'nguoi_chia_se'] },
  { href: '/care-schedules', label: 'Lịch chăm sóc', icon: '🏥', roles: ['admin', 'gia_dinh_chia_se', 'kip_cham_soc'] },
];

export default function Sidebar({ isMobile = false, mobileOpen = false, setMobileOpen }: SidebarProps) {
  const pathname = usePathname();
  const { user } = useAuth();
  
  // Desktop: collapsed state, Mobile: always expanded (không dùng collapse)
  const [collapsed, setCollapsed] = useState(isMobile ? false : false);
  
  // Mobile: nếu không mở thì không render gì cả (do Layout quản lý)
  if (isMobile && !mobileOpen) return null;
  
  // Mobile: Ẩn khi mobileOpen=true, Desktop: luôn hiện
  if (isMobile && !mobileOpen) return null;

  const userRole = user?.user_metadata?.role || null;

  // Lọc items: Chỉ hiển thị 5 items chính
  const mainItems = navItems.filter(item => {
    if (!item.roles) return true;
    if (!userRole) return false;
    return item.roles.includes(userRole);
  });

  return (
    <div className={`bg-[#2D3748] text-white h-screen ${collapsed ? 'w-16' : 'w-64'} transition-all duration-300 flex flex-col shadow-lg`}>
      {/* Logo / Toggle */}
      <div className="p-4 flex items-center justify-between border-b border-gray-800">
        {!collapsed && <h1 className="text-xl font-bold">📊 Student Tracker</h1>}
        <button
          onClick={() => setCollapsed(!collapsed)}
          className="text-gray-400 hover:text-white transition-colors"
        >
          {collapsed ? '→' : '←'}
        </button>
      </div>

      {/* User Info */}
      {!collapsed && user && (
        <div className="px-4 py-3 border-b border-[#6B6B6B]">
          <p className="text-xs text-gray-400 uppercase tracking-wider">Đăng nhập với</p>
          <p className="text-sm font-medium text-white truncate">{user.email}</p>
          {userRole && (
            <span className={`inline-block mt-1 px-2 py-0.5 text-xs rounded-full ${
              userRole === 'admin' ? 'bg-[#E8B4B8] text-white' : 
              userRole === 'gia_dinh_chia_se' ? 'bg-[#5B9BD5] text-white' : 
              userRole === 'nguoi_chia_se' ? 'bg-[#8FA998] text-white' : 
              userRole === 'kip_cham_soc' ? 'bg-[#D4C4A8] text-gray-900' :
              'bg-[#D4C4A8] text-gray-900'
            }`}>
              {userRole.replace('_', ' ')}
            </span>
          )}
        </div>
      )}

      {/* Navigation */}
       <nav className="flex-1 overflow-y-auto py-4">
         <ul className="space-y-1 px-2">
           {mainItems.map((item) => {
            const isActive = pathname === item.href || pathname.startsWith(item.href + '/');
            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className={`flex items-center px-4 py-3 rounded-lg transition-all ${isActive ? 'bg-[#5B9BD5] text-white' : 'text-gray-300 hover:bg-[#6B6B6B] hover:text-[#2D3748]'}`}
                >
                  <span className="text-xl mr-3">{item.icon}</span>
                  {!collapsed && <span className="text-sm font-medium">{item.label}</span>}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>

      {/* Bottom Actions */}
      <div className="p-4 border-t border-[#6B6B6B] space-y-2">
        <Link
          href="/profile"
          className={`flex items-center px-4 py-2 rounded-lg transition-all ${
            pathname === '/profile' 
              ? 'bg-[#5B9BD5] text-white' 
              : 'text-[#6B6B6B] hover:bg-[#6B6B6B] hover:text-white'
          }`}
        >
          <span className="text-xl mr-3">👤</span>
          {!collapsed && <span className="text-sm">Hồ sơ</span>}
        </Link>
        <button
          onClick={async () => {
            const { supabase } = await import('@/lib/supabase');
            await supabase.auth.signOut();
            window.location.href = '/login';
          }}
          className="w-full flex items-center px-4 py-2 rounded-lg transition-all text-[#EF4444] hover:bg-[#EF4444] hover:text-white"
        >
          <span className="text-xl mr-3">🚪</span>
          {!collapsed && <span className="text-sm">Đăng xuất</span>}
        </button>
      </div>
    </div>
  );
}
