'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useApp } from '@/context/AppContext';
import { HugeiconsIcon } from '@hugeicons/react';
import { 
  UserIcon, 
  Mail01Icon, 
  LockIcon, 
  ViewIcon, 
  ViewOffIcon, 
  ArrowLeft01Icon
} from '@hugeicons/core-free-icons';

export default function Register() {
  const router = useRouter();
  const { currentUser, registerUser, loading } = useApp();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [agree, setAgree] = useState(false);

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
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

    if (!name || !email || !password || !confirmPassword) {
      setError('Semua kolom harus diisi.');
      return;
    }

    if (password !== confirmPassword) {
      setError('Password dan konfirmasi password tidak cocok.');
      return;
    }

    if (password.length < 8) {
      setError('Password minimal 8 karakter.');
      return;
    }

    if (!agree) {
      setError('Anda harus menyetujui syarat dan ketentuan.');
      return;
    }

    setSubmitting(true);
    const result = await registerUser(name, email, password);
    setSubmitting(false);

    if (result.success) {
      setSuccess(true);
      setTimeout(() => {
        router.replace('/dashboard');
      }, 2000);
    } else {
      setError(result.error || 'Pendaftaran gagal. Coba lagi.');
    }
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
      <div className="max-w-md w-full bg-white/80 backdrop-blur-md rounded-[28px] border border-slate-100 shadow-xl p-8 relative flex flex-col items-center">
        {/* Back Link */}
        <Link 
          href="/auth/login" 
          className="absolute left-6 top-6 flex items-center gap-1.5 text-xs text-slate-400 hover:text-slate-700 transition-colors font-medium"
        >
          <HugeiconsIcon icon={ArrowLeft01Icon} size={14} />
          Back to Login
        </Link>

        {/* User Icon Circle */}
        <div className="w-14 h-14 rounded-full bg-gradient-to-tr from-blue-600 to-blue-400 flex items-center justify-center text-white shadow-lg shadow-blue-500/20 mt-6 mb-4 select-none">
          <HugeiconsIcon icon={UserIcon} size={24} />
        </div>

        {/* Heading */}
        <h2 className="text-2xl font-bold text-slate-800 tracking-tight">
          Create Account
        </h2>
        <p className="text-xs text-slate-400 mt-1.5 font-medium">
          Join us today! It takes only a few steps.
        </p>

        {/* Form */}
        <form onSubmit={handleSubmit} className="w-full mt-6 space-y-4">
          {error && (
            <div className="p-3 bg-red-50 border border-red-100 rounded-xl text-xs text-red-600 font-medium text-center">
              {error}
            </div>
          )}
          {success && (
            <div className="p-3 bg-green-50 border border-green-100 rounded-xl text-xs text-green-600 font-medium text-center animate-pulse">
              Pendaftaran berhasil! Mengalihkan ke dashboard...
            </div>
          )}

          {/* Name Field */}
          <div className="space-y-1.5">
            <label className="text-[11px] font-bold text-slate-500 uppercase tracking-wider pl-1">
              Name
            </label>
            <div className="relative">
              <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                <HugeiconsIcon icon={UserIcon} size={16} />
              </span>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Your full name"
                disabled={submitting}
                className="w-full pl-10 pr-4 py-2.5 bg-slate-50/50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/10 focus:border-blue-500 text-slate-700 placeholder-slate-400 transition-all disabled:opacity-60"
              />
            </div>
          </div>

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
                placeholder="Min. 8 karakter"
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

          {/* Confirm Password Field */}
          <div className="space-y-1.5">
            <label className="text-[11px] font-bold text-slate-500 uppercase tracking-wider pl-1">
              Confirm Password
            </label>
            <div className="relative">
              <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                <HugeiconsIcon icon={LockIcon} size={16} />
              </span>
              <input
                type={showConfirmPassword ? "text" : "password"}
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                placeholder="Ulangi password"
                disabled={submitting}
                className="w-full pl-10 pr-10 py-2.5 bg-slate-50/50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/10 focus:border-blue-500 text-slate-700 placeholder-slate-400 transition-all disabled:opacity-60"
              />
              <button
                type="button"
                onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                className="absolute inset-y-0 right-0 pr-3.5 flex items-center text-slate-400 hover:text-slate-600 transition-colors"
              >
                <HugeiconsIcon icon={showConfirmPassword ? ViewOffIcon : ViewIcon} size={16} />
              </button>
            </div>
          </div>

          {/* Terms Checkbox */}
          <div className="flex items-center pt-1.5">
            <input
              type="checkbox"
              id="agree"
              checked={agree}
              onChange={(e) => setAgree(e.target.checked)}
              className="w-4 h-4 text-blue-600 border-slate-300 rounded focus:ring-blue-500/20 cursor-pointer"
            />
            <label htmlFor="agree" className="ml-2 text-xs text-slate-500 select-none cursor-pointer font-medium">
              I agree to the terms and conditions
            </label>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={submitting}
            className="w-full py-2.5 bg-[#73a2fc] hover:bg-[#5c8ee6] text-white rounded-xl text-sm font-semibold transition-all shadow-md shadow-blue-500/10 cursor-pointer mt-2 disabled:opacity-60 disabled:cursor-not-allowed flex items-center justify-center gap-2"
          >
            {submitting ? (
              <>
                <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                Mendaftar...
              </>
            ) : (
              'Register'
            )}
          </button>
        </form>

        {/* Footer Link */}
        <p className="text-xs text-slate-500 mt-6 font-medium">
          Already have an account?{' '}
          <Link href="/auth/login" className="text-blue-500 hover:underline font-bold">
            Login
          </Link>
        </p>
      </div>
    </div>
  );
}
