'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useApp } from '@/context/AppContext';
import { HugeiconsIcon } from '@hugeicons/react';;
import { 
  UserIcon, 
  Mail01Icon, 
  LockIcon, 
  ViewIcon, 
  ViewOffIcon
} from '@hugeicons/core-free-icons';

export default function Login() {
  const router = useRouter();
  const { currentUser, loginUser, loading } = useApp();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);

  useEffect(() => {
    if (!loading && currentUser) {
      router.replace('/dashboard');
    }
  }, [currentUser, loading, router]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!email || !password) {
      setError('Email dan password harus diisi.');
      return;
    }

    setSubmitting(true);
    const result = await loginUser(email, password);
    setSubmitting(false);

    if (result.success) {
      setSuccess(true);
      setTimeout(() => {
        router.replace('/dashboard');
      }, 1000);
    } else {
      setError(result.error || 'Email atau password salah.');
    }
  };

  const handleFillAdmin = () => {
    setEmail('admin@smkn2malang.sch.id');
    setPassword('Admin@SMKN2');
    setError('');
  };

  if (loading || currentUser) {
    return (
      <div className="flex-1 flex items-center justify-center min-h-screen bg-slate-50">
        <div className="w-10 h-10 border-4 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  return (
    <div className="flex-1 flex items-center justify-center min-h-screen bg-gradient-to-tr from-slate-100 via-blue-50/20 to-slate-100 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full bg-white/80 backdrop-blur-md rounded-[28px] border border-slate-100 shadow-xl p-8 flex flex-col items-center">
        {/* User Icon Circle */}
        <div className="w-14 h-14 rounded-full bg-gradient-to-tr from-blue-600 to-blue-400 flex items-center justify-center text-white shadow-lg shadow-blue-500/20 mt-4 mb-4 select-none">
          <HugeiconsIcon icon={UserIcon} size={24} />
        </div>

        {/* Heading */}
        <h2 className="text-2xl font-bold text-slate-800 tracking-tight">
          Welcome Back
        </h2>
        <p className="text-xs text-slate-400 mt-1.5 font-medium">
          Sign in to your account
        </p>

        {/* Admin Credentials Box */}
        <div 
          onClick={handleFillAdmin}
          className="w-full mt-4 p-3 bg-slate-50 border border-slate-150 rounded-xl text-[10px] text-slate-500 font-semibold text-center cursor-pointer hover:bg-slate-100/70 active:scale-95 transition-all select-none"
        >
          Akun Admin:{' '}
          <span className="text-blue-600 underline">admin@smkn2malang.sch.id</span> /{' '}
          <span className="text-blue-600 underline">Admin@SMKN2</span> (Klik untuk isi)
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="w-full mt-5 space-y-4">
          {error && (
            <div className="p-3 bg-red-50 border border-red-100 rounded-xl text-xs text-red-600 font-medium text-center">
              {error}
            </div>
          )}
          {success && (
            <div className="p-3 bg-green-50 border border-green-100 rounded-xl text-xs text-green-600 font-medium text-center animate-pulse">
              Login berhasil! Mengalihkan...
            </div>
          )}

          {/* Email Field */}
          <div className="space-y-1.5">
            <label className="text-[11px] font-bold text-slate-500 uppercase tracking-wider pl-1">
              Email
            </label>
            <div className="relative">
              <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                <HugeiconsIcon icon={Mail01Icon} size={16} />
              </span>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Your email address"
                disabled={submitting}
                className="w-full pl-10 pr-4 py-2.5 bg-slate-50/50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/10 focus:border-blue-500 text-slate-700 placeholder-slate-400 transition-all disabled:opacity-60"
              />
            </div>
          </div>

          {/* Password Field */}
          <div className="space-y-1.5">
            <label className="text-[11px] font-bold text-slate-500 uppercase tracking-wider pl-1">
              Password
            </label>
            <div className="relative">
              <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                <HugeiconsIcon icon={LockIcon} size={16} />
              </span>
              <input
                type={showPassword ? "text" : "password"}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Your password"
                disabled={submitting}
                className="w-full pl-10 pr-10 py-2.5 bg-slate-50/50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/10 focus:border-blue-500 text-slate-700 placeholder-slate-400 transition-all disabled:opacity-60"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute inset-y-0 right-0 pr-3.5 flex items-center text-slate-400 hover:text-slate-600 transition-colors"
              >
                <HugeiconsIcon icon={showPassword ? ViewOffIcon : ViewIcon} size={16} />
              </button>
            </div>
          </div>

          {/* Submit Button */}
          <div className="space-y-2 pt-2">
            <button
              type="submit"
              disabled={submitting}
              className="w-full py-2.5 bg-[#1e6ffd] hover:bg-[#1559ce] text-white rounded-xl text-sm font-semibold transition-all shadow-md shadow-blue-500/10 cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed flex items-center justify-center gap-2"
            >
              {submitting ? (
                <>
                  <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  Masuk...
                </>
              ) : (
                'Login'
              )}
            </button>
          </div>
        </form>

        {/* Footer Link */}
        <p className="text-xs text-slate-500 mt-6 font-medium">
          Don&apos;t have an account?{' '}
          <Link href="/auth/register" className="text-blue-500 hover:underline font-bold">
            Register
          </Link>
        </p>
      </div>
    </div>
  );
}
