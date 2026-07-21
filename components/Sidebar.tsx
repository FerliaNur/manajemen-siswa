'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useApp } from '@/context/AppContext';
import { HugeiconsIcon } from '@hugeicons/react';
import { 
  Home01Icon, 
  UserGroupIcon, 
  GraduationCapIcon, 
  AlertCircleIcon 
} from '@hugeicons/core-free-icons';
import { cn } from '@/lib/utils';

export default function Sidebar() {
  const pathname = usePathname();
  const { currentUser } = useApp();

  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', path: '/dashboard', icon: Home01Icon },
    { id: 'siswa', label: 'Siswa', path: '/dashboard/siswa', icon: UserGroupIcon },
    { id: 'kelas', label: 'Kelas', path: '/dashboard/kelas', icon: GraduationCapIcon },
    { id: 'pelanggaran', label: 'Pelanggaran', path: '/dashboard/pelanggaran', icon: AlertCircleIcon },
  ];

  // Helper to determine if link is active
  const isActiveRoute = (path: string) => {
    if (path === '/dashboard') {
      return pathname === '/dashboard';
    }
    return pathname.startsWith(path);
  };

  // Get initials for profile bubble
  const getInitials = (name: string) => {
    return name
      .split(' ')
      .map((n) => n[0])
      .join('')
      .slice(0, 2)
      .toUpperCase();
  };

  const userInitials = currentUser ? getInitials(currentUser.name) : 'AS';

  return (
    <aside className="w-[240px] border-r border-slate-100 bg-white flex flex-col h-screen shrink-0 sticky top-0 select-none">
      {/* Brand Header */}
      <div className="h-[70px] px-6 border-b border-slate-100 flex items-center gap-3 shrink-0">
        <div className="w-8 h-8 rounded-lg bg-blue-600 flex items-center justify-center text-white font-bold text-sm select-none">
          MS
        </div>
        <span className="font-semibold text-slate-800 text-sm tracking-tight">
          Manajemen Siswa
        </span>
      </div>

      {/* Nav Menu */}
      <nav className="flex-1 py-6 px-4 space-y-1">
        {menuItems.map((item) => {
          const isActive = isActiveRoute(item.path);
          return (
            <Link
              key={item.id}
              href={item.path}
              className={cn(
                "flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 text-left",
                isActive 
                  ? "bg-blue-600 text-white shadow-md shadow-blue-500/20" 
                  : "text-slate-400 hover:text-slate-700 hover:bg-slate-50"
              )}
            >
              <HugeiconsIcon 
                icon={item.icon} 
                size={18} 
                className={isActive ? "text-white" : "text-slate-400 group-hover:text-slate-600"} 
              />
              {item.label}
            </Link>
          );
        })}
      </nav>

      {/* Footer / Profile */}
      <div className="p-4 border-t border-slate-100 bg-slate-50/50">
        <div className="flex items-center gap-3 p-2 rounded-xl">
          <div className="w-10 h-10 rounded-full bg-orange-100 flex items-center justify-center text-orange-700 font-semibold text-sm border border-orange-200 shrink-0 select-none">
            {userInitials}
          </div>
          <div className="min-w-0 flex-1">
            <p className="text-xs font-semibold text-slate-800 truncate">
              {currentUser?.name || 'Admin Sekolah'}
            </p>
            <p className="text-[10px] text-slate-400 truncate mt-0.5 font-medium">
              {currentUser?.email || 'admin@sekolah.com'}
            </p>
          </div>
        </div>
      </div>
    </aside>
  );
}
