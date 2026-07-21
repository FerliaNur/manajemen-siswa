'use client';

import React, { useState, useRef, useEffect } from 'react';
import { useApp } from '@/context/AppContext';
import { useRouter } from 'next/navigation';
import { HugeiconsIcon } from '@hugeicons/react';
import { Logout01Icon, UserIcon } from '@hugeicons/core-free-icons';

export default function Header() {
  const { currentUser, logoutUser } = useApp();
  const router = useRouter();
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Close dropdown on click outside
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setDropdownOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleLogout = () => {
    logoutUser();
    router.replace('/auth/login');
  };

  // Get user initials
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
    <header className="h-[70px] bg-white border-b border-slate-100 flex items-center justify-between px-8 sticky top-0 z-10 shrink-0 select-none">
      <h2 className="text-sm font-bold text-slate-800 tracking-tight">
        SMKN 2 MALANG
      </h2>
      
      <div className="relative" ref={dropdownRef}>
        {/* Profile Bubble */}
        <div 
          onClick={() => setDropdownOpen(!dropdownOpen)}
          className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center text-slate-700 font-semibold text-xs border border-slate-200 cursor-pointer hover:bg-slate-200 transition-colors select-none"
        >
          {userInitials}
        </div>

        {/* Dropdown Menu */}
        {dropdownOpen && (
          <div className="absolute right-0 mt-2 w-56 bg-white border border-slate-100 rounded-2xl shadow-lg py-2 z-50 animate-in fade-in slide-in-from-top-2 duration-200">
            {/* User Info header */}
            <div className="px-4 py-2.5 border-b border-slate-50">
              <p className="text-xs font-bold text-slate-800 truncate">
                {currentUser?.name || 'Admin Sekolah'}
              </p>
              <p className="text-[10px] text-slate-400 truncate mt-0.5 font-medium">
                {currentUser?.email || 'admin@sekolah.com'}
              </p>
            </div>
            
            {/* Logout Action */}
            <button
              onClick={handleLogout}
              className="w-full flex items-center gap-2.5 px-4 py-2.5 text-left text-xs font-semibold text-red-500 hover:bg-red-50/50 transition-colors cursor-pointer"
            >
              <HugeiconsIcon icon={Logout01Icon} size={14} className="text-red-500" />
              Keluar / Logout
            </button>
          </div>
        )}
      </div>
    </header>
  );
}
