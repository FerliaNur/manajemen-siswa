'use client';

import React from 'react';
import { HugeiconsIcon } from '@hugeicons/react';
import { 
  UserGroupIcon, 
  GraduationCapIcon, 
  ChartIncreaseIcon, 
  AlertCircleIcon,
  BookOpen01Icon,
  Timer01Icon,
  CircleIcon
} from '@hugeicons/core-free-icons';

// Define layout and metrics matching screenshots
export default function DashboardTab() {
  return (
    <div className="space-y-6">
      {/* Page Title */}
      <h1 className="text-xl font-bold text-slate-800 tracking-tight">
        Dashboard Siswa
      </h1>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        {/* Siswa Card */}
        <div className="bg-white p-6 rounded-2xl border border-slate-100/80 shadow-sm flex items-center justify-between transition-all duration-300 hover:shadow-md hover:translate-y-[-2px]">
          <div className="space-y-2">
            <p className="text-xs font-semibold text-slate-400">Siswa</p>
            <p className="text-3xl font-bold text-slate-800">18</p>
            <p className="text-xs text-slate-400">Siswa Aktif</p>
          </div>
          <div className="w-12 h-12 rounded-xl bg-blue-600 flex items-center justify-center text-white shadow-md shadow-blue-500/20">
            <HugeiconsIcon icon={UserGroupIcon} size={22} />
          </div>
        </div>

        {/* Kelas Card */}
        <div className="bg-white p-6 rounded-2xl border border-slate-100/80 shadow-sm flex items-center justify-between transition-all duration-300 hover:shadow-md hover:translate-y-[-2px]">
          <div className="space-y-2">
            <p className="text-xs font-semibold text-slate-400">Kelas</p>
            <p className="text-3xl font-bold text-slate-800">6</p>
            <p className="text-xs text-slate-400">Kelas Aktif</p>
          </div>
          <div className="w-12 h-12 rounded-xl bg-emerald-500 flex items-center justify-center text-white shadow-md shadow-emerald-500/20">
            <HugeiconsIcon icon={GraduationCapIcon} size={22} />
          </div>
        </div>

        {/* Rata-Rata Card */}
        <div className="bg-white p-6 rounded-2xl border border-slate-100/80 shadow-sm flex items-center justify-between transition-all duration-300 hover:shadow-md hover:translate-y-[-2px]">
          <div className="space-y-2">
            <p className="text-xs font-semibold text-slate-400">Rata-Rata per Kelas</p>
            <p className="text-3xl font-bold text-slate-800">3</p>
            <p className="text-xs text-slate-400">Siswa per kelas</p>
          </div>
          <div className="w-12 h-12 rounded-xl bg-amber-500 flex items-center justify-center text-white shadow-md shadow-amber-500/20">
            <HugeiconsIcon icon={ChartIncreaseIcon} size={22} />
          </div>
        </div>

        {/* Pelanggaran Card */}
        <div className="bg-white p-6 rounded-2xl border border-slate-100/80 shadow-sm flex items-center justify-between transition-all duration-300 hover:shadow-md hover:translate-y-[-2px]">
          <div className="space-y-2">
            <p className="text-xs font-semibold text-slate-400">Pelanggaran</p>
            <p className="text-3xl font-bold text-slate-800">12</p>
            <p className="text-xs text-slate-400">Total Pelanggaran</p>
          </div>
          <div className="w-12 h-12 rounded-xl bg-red-500 flex items-center justify-center text-white shadow-md shadow-red-500/20">
            <HugeiconsIcon icon={AlertCircleIcon} size={22} />
          </div>
        </div>
      </div>

      {/* Row 1: Siswa per Kelas & Jenis Kelamin */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Siswa per Kelas Bar Chart */}
        <div className="bg-white p-6 rounded-2xl border border-slate-100/80 shadow-sm flex flex-col space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <HugeiconsIcon icon={UserGroupIcon} size={18} className="text-blue-500" />
              <h3 className="text-sm font-bold text-slate-800">Siswa per Kelas</h3>
            </div>
            <span className="px-2.5 py-0.5 rounded-full bg-slate-50 text-[10px] font-semibold text-slate-400 border border-slate-100 select-none">
              Gender Distribution
            </span>
          </div>

          {/* SVG Bar Chart */}
          <div className="h-[240px] w-full relative">
            <svg viewBox="0 0 540 240" className="w-full h-full">
              {/* Grid Lines */}
              <line x1="50" y1="40" x2="510" y2="40" stroke="#f1f5f9" strokeWidth="1" strokeDasharray="3 3" />
              <line x1="50" y1="75" x2="510" y2="75" stroke="#f1f5f9" strokeWidth="1" strokeDasharray="3 3" />
              <line x1="50" y1="110" x2="510" y2="110" stroke="#f1f5f9" strokeWidth="1" strokeDasharray="3 3" />
              <line x1="50" y1="145" x2="510" y2="145" stroke="#f1f5f9" strokeWidth="1" strokeDasharray="3 3" />
              <line x1="50" y1="180" x2="510" y2="180" stroke="#e2e8f0" strokeWidth="1" />

              {/* Y-Axis Labels */}
              <text x="35" y="44" className="text-[10px] fill-slate-400 font-medium" textAnchor="end">2</text>
              <text x="35" y="79" className="text-[10px] fill-slate-400 font-medium" textAnchor="end">1.5</text>
              <text x="35" y="114" className="text-[10px] fill-slate-400 font-medium" textAnchor="end">1</text>
              <text x="35" y="149" className="text-[10px] fill-slate-400 font-medium" textAnchor="end">0.5</text>
              <text x="35" y="184" className="text-[10px] fill-slate-400 font-medium" textAnchor="end">0</text>

              {/* Bar groups: X RPL 1 to XII RPL 2 */}
              {/* Group width is approx 60px, interval is 75px */}
              {/* X RPL 1: L=2, P=1 */}
              <g className="group/bar">
                <rect x="75" y="40" width="16" height="140" fill="#3b82f6" rx="3" className="transition-all duration-300 hover:fill-blue-700" />
                <rect x="94" y="110" width="16" height="70" fill="#ec4899" rx="3" className="transition-all duration-300 hover:fill-pink-600" />
                <text x="92" y="202" className="text-[10px] fill-slate-400 font-medium" textAnchor="middle">X RPL 1</text>
              </g>

              {/* X RPL 2: L=1, P=2 */}
              <g className="group/bar">
                <rect x="150" y="110" width="16" height="70" fill="#3b82f6" rx="3" className="transition-all duration-300 hover:fill-blue-700" />
                <rect x="169" y="40" width="16" height="140" fill="#ec4899" rx="3" className="transition-all duration-300 hover:fill-pink-600" />
                <text x="167" y="202" className="text-[10px] fill-slate-400 font-medium" textAnchor="middle">X RPL 2</text>
              </g>

              {/* XI RPL 1: L=2, P=1 */}
              <g className="group/bar">
                <rect x="225" y="40" width="16" height="140" fill="#3b82f6" rx="3" className="transition-all duration-300 hover:fill-blue-700" />
                <rect x="244" y="110" width="16" height="70" fill="#ec4899" rx="3" className="transition-all duration-300 hover:fill-pink-600" />
                <text x="242" y="202" className="text-[10px] fill-slate-400 font-medium" textAnchor="middle">XI RPL 1</text>
              </g>

              {/* XI RPL 2: L=1, P=2 */}
              <g className="group/bar">
                <rect x="300" y="110" width="16" height="70" fill="#3b82f6" rx="3" className="transition-all duration-300 hover:fill-blue-700" />
                <rect x="319" y="40" width="16" height="140" fill="#ec4899" rx="3" className="transition-all duration-300 hover:fill-pink-600" />
                <text x="317" y="202" className="text-[10px] fill-slate-400 font-medium" textAnchor="middle">XI RPL 2</text>
              </g>

              {/* XII RPL 1: L=2, P=1 */}
              <g className="group/bar">
                <rect x="375" y="40" width="16" height="140" fill="#3b82f6" rx="3" className="transition-all duration-300 hover:fill-blue-700" />
                <rect x="394" y="110" width="16" height="70" fill="#ec4899" rx="3" className="transition-all duration-300 hover:fill-pink-600" />
                <text x="392" y="202" className="text-[10px] fill-slate-400 font-medium" textAnchor="middle">XII RPL 1</text>
              </g>

              {/* XII RPL 2: L=1, P=2 */}
              <g className="group/bar">
                <rect x="450" y="110" width="16" height="70" fill="#3b82f6" rx="3" className="transition-all duration-300 hover:fill-blue-700" />
                <rect x="469" y="40" width="16" height="140" fill="#ec4899" rx="3" className="transition-all duration-300 hover:fill-pink-600" />
                <text x="467" y="202" className="text-[10px] fill-slate-400 font-medium" textAnchor="middle">XII RPL 2</text>
              </g>
            </svg>
          </div>

          {/* Legend */}
          <div className="flex items-center justify-center gap-6 pt-2 border-t border-slate-50 text-xs">
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 rounded bg-blue-500 block"></span>
              <span className="font-semibold text-slate-500">Laki-Laki</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 rounded bg-pink-500 block"></span>
              <span className="font-semibold text-slate-500">Perempuan</span>
            </div>
          </div>
        </div>

        {/* Jenis Kelamin Donut Chart */}
        <div className="bg-white p-6 rounded-2xl border border-slate-100/80 shadow-sm flex flex-col space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <HugeiconsIcon icon={CircleIcon} size={18} className="text-emerald-500" />
              <h3 className="text-sm font-bold text-slate-800">Jenis Kelamin</h3>
            </div>
            <span className="px-2.5 py-0.5 rounded-full bg-slate-50 text-[10px] font-semibold text-slate-400 border border-slate-100 select-none">
              Total Ratio
            </span>
          </div>

          {/* SVG Pie Chart with text labels */}
          <div className="h-[240px] w-full flex items-center justify-center">
            <svg viewBox="0 0 300 240" className="w-full max-w-[280px]">
              {/* Top half - Laki-Laki (50%) */}
              <path 
                d="M 230 120 A 80 80 0 0 0 70 120 L 70 120 Z" 
                fill="#3b82f6" 
                stroke="#ffffff"
                strokeWidth="3"
                className="transition-all duration-300 hover:opacity-90 cursor-pointer"
              />
              {/* Bottom half - Perempuan (50%) */}
              <path 
                d="M 70 120 A 80 80 0 0 0 230 120 L 230 120 Z" 
                fill="#ec4899" 
                stroke="#ffffff"
                strokeWidth="3"
                className="transition-all duration-300 hover:opacity-90 cursor-pointer"
              />

              {/* Labels on chart */}
              <text x="150" y="80" className="text-[10px] fill-blue-700 font-bold" textAnchor="middle">
                Laki-Laki (50.0%)
              </text>
              <text x="150" y="170" className="text-[10px] fill-pink-600 font-bold" textAnchor="middle">
                Perempuan (50.0%)
              </text>
            </svg>
          </div>

          {/* Legend */}
          <div className="flex items-center justify-center gap-6 pt-2 border-t border-slate-50 text-xs">
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 rounded bg-blue-500 block"></span>
              <span className="font-semibold text-slate-500">Laki-Laki</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 rounded bg-pink-500 block"></span>
              <span className="font-semibold text-slate-500">Perempuan</span>
            </div>
          </div>
        </div>
      </div>

      {/* Row 2: Tren Pelanggaran & Jenis Pelanggaran */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Tren Pelanggaran Siswa Area Chart */}
        <div className="bg-white p-6 rounded-2xl border border-slate-100/80 shadow-sm flex flex-col space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <HugeiconsIcon icon={ChartIncreaseIcon} size={18} className="text-red-500" />
              <h3 className="text-sm font-bold text-slate-800">Tren Pelanggaran Siswa</h3>
            </div>
            <span className="px-2.5 py-0.5 rounded-full bg-slate-50 text-[10px] font-semibold text-slate-400 border border-slate-100 select-none">
              6 Bulan Terakhir
            </span>
          </div>

          {/* SVG Area Chart */}
          <div className="h-[240px] w-full relative">
            <svg viewBox="0 0 500 240" className="w-full h-full">
              {/* Gradients */}
              <defs>
                <linearGradient id="resolvedGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#10b981" stopOpacity="0.25" />
                  <stop offset="100%" stopColor="#10b981" stopOpacity="0.0" />
                </linearGradient>
                <linearGradient id="violationGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#ef4444" stopOpacity="0.25" />
                  <stop offset="100%" stopColor="#ef4444" stopOpacity="0.0" />
                </linearGradient>
              </defs>

              {/* Grid Lines */}
              <line x1="50" y1="40" x2="470" y2="40" stroke="#f1f5f9" strokeWidth="1" strokeDasharray="3 3" />
              <line x1="50" y1="110" x2="470" y2="110" stroke="#f1f5f9" strokeWidth="1" strokeDasharray="3 3" />
              <line x1="50" y1="180" x2="470" y2="180" stroke="#e2e8f0" strokeWidth="1" />

              {/* Y-Axis Labels */}
              <text x="35" y="44" className="text-[10px] fill-slate-400 font-medium" textAnchor="end">2</text>
              <text x="35" y="114" className="text-[10px] fill-slate-400 font-medium" textAnchor="end">1.5</text>
              <text x="35" y="184" className="text-[10px] fill-slate-400 font-medium" textAnchor="end">0</text>

              {/* X-Axis Labels & Vertical grid lines */}
              {/* X positions: Feb=50, Mar=134, Apr=218, May=302, Jun=386, Jul=470 */}
              <g className="text-[10px] fill-slate-400 font-medium" textAnchor="middle">
                <text x="50" y="202">2026-02</text>
                <text x="134" y="202">2026-03</text>
                <text x="218" y="202">2026-04</text>
                <text x="302" y="202">2026-05</text>
                <text x="386" y="202">2026-06</text>
                <text x="470" y="202">2026-07</text>
              </g>

              {/* Vertical guideline dots/ticks */}
              {[50, 134, 218, 302, 386, 470].map((x, i) => (
                <line key={i} x1={x} y1="180" x2={x} y2="185" stroke="#cbd5e1" strokeWidth="1" />
              ))}

              {/* Fill Area - Diselesaikan (Green) */}
              {/* Value list: 2, 2, 2, 2, 1, 0 */}
              {/* Y coords: Feb=40, Mar=40, Apr=40, May=40, Jun=110, Jul=180 */}
              <path 
                d="M 50 40 L 134 40 L 218 40 L 302 40 C 330 40, 360 80, 386 110 C 410 135, 440 180, 470 180 L 470 180 L 50 180 Z" 
                fill="url(#resolvedGrad)" 
              />
              
              {/* Fill Area - Pelanggaran (Red) */}
              {/* Value list: 0, 0, 0, 0, 1, 2 */}
              {/* Y coords: Feb=180, Mar=180, Apr=180, May=180, Jun=110, Jul=40 */}
              <path 
                d="M 50 180 L 134 180 L 218 180 L 302 180 C 330 180, 360 140, 386 110 C 410 85, 440 40, 470 40 L 470 180 Z" 
                fill="url(#violationGrad)" 
              />

              {/* Lines on top */}
              <path 
                d="M 50 40 L 134 40 L 218 40 L 302 40 C 330 40, 360 80, 386 110 C 410 135, 440 180, 470 180" 
                fill="none" 
                stroke="#10b981" 
                strokeWidth="2" 
              />
              <path 
                d="M 50 180 L 134 180 L 218 180 L 302 180 C 330 180, 360 140, 386 110 C 410 85, 440 40, 470 40" 
                fill="none" 
                stroke="#ef4444" 
                strokeWidth="2" 
              />

              {/* Data Node Dots */}
              <circle cx="386" cy="110" r="4" fill="#ffffff" stroke="#10b981" strokeWidth="2" />
              <circle cx="386" cy="110" r="4" fill="#ffffff" stroke="#ef4444" strokeWidth="2" />
            </svg>
          </div>

          {/* Legend */}
          <div className="flex items-center justify-center gap-6 pt-2 border-t border-slate-50 text-xs">
            <div className="flex items-center gap-2">
              <span className="w-3.5 h-1 bg-emerald-500 rounded-full block"></span>
              <span className="font-semibold text-slate-500">Diselesaikan</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-3.5 h-1 bg-red-500 rounded-full block"></span>
              <span className="font-semibold text-slate-500">Pelanggaran</span>
            </div>
          </div>
        </div>

        {/* Jenis Pelanggaran List */}
        <div className="bg-white p-6 rounded-2xl border border-slate-100/80 shadow-sm flex flex-col justify-between space-y-4">
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <HugeiconsIcon icon={BookOpen01Icon} size={18} className="text-amber-500" />
                <h3 className="text-sm font-bold text-slate-800">Jenis Pelanggaran</h3>
              </div>
              <span className="px-2.5 py-0.5 rounded-full bg-slate-50 text-[10px] font-semibold text-slate-400 border border-slate-100 select-none">
                Top 5
              </span>
            </div>

            {/* List */}
            <div className="space-y-3.5">
              {[
                { name: 'Terlambat Masuk Kelas', count: 3, color: 'bg-red-500' },
                { name: 'Tidak Mengerjakan Tugas', count: 2, color: 'bg-orange-500' },
                { name: 'Membolos', count: 2, color: 'bg-amber-500' },
                { name: 'Seragam Tidak Lengkap', count: 2, color: 'bg-yellow-500' },
                { name: 'Menggunakan HP saat Pelajaran', count: 1, color: 'bg-green-500' },
              ].map((item, i) => (
                <div key={i} className="flex items-center justify-between text-xs text-slate-600">
                  <div className="flex items-center gap-2.5">
                    <span className={`w-2 h-2 rounded-full ${item.color} shrink-0`}></span>
                    <span className="font-medium text-slate-700">{item.name}</span>
                  </div>
                  <span className="font-bold text-slate-800">{item.count}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Footer Card */}
          <div className="pt-4 border-t border-slate-100 flex items-center justify-between text-xs text-slate-400 font-medium">
            <span>Total Pelanggaran</span>
            <span className="text-slate-700 font-bold text-sm">12</span>
          </div>
        </div>
      </div>

      {/* Row 3: Tingkat Pelanggaran & Pelanggaran Terbanyak */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Tingkat Pelanggaran List */}
        <div className="bg-white p-6 rounded-2xl border border-slate-100/80 shadow-sm flex flex-col space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <HugeiconsIcon icon={Timer01Icon} size={18} className="text-purple-500" />
              <h3 className="text-sm font-bold text-slate-800">Tingkat Pelanggaran</h3>
            </div>
          </div>

          <div className="space-y-4 flex-1 flex flex-col justify-center">
            {[
              { name: 'Ringan', count: 7, color: 'bg-green-500', textClass: 'text-green-700 bg-green-50/50 border-green-100' },
              { name: 'Sedang', count: 3, color: 'bg-blue-500', textClass: 'text-blue-700 bg-blue-50/50 border-blue-100' },
              { name: 'Berat', count: 2, color: 'bg-red-500', textClass: 'text-red-700 bg-red-50/50 border-red-100' },
            ].map((item, i) => (
              <div key={i} className="flex items-center justify-between text-xs">
                <div className="flex items-center gap-2.5">
                  <span className={`w-2.5 h-2.5 rounded-full ${item.color}`}></span>
                  <span className="font-semibold text-slate-700">{item.name}</span>
                </div>
                <span className={`px-2.5 py-0.5 rounded-full font-bold border text-[10px] min-w-[28px] text-center ${item.textClass}`}>
                  {item.count}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Pelanggaran Terbanyak per Kelas */}
        <div className="bg-white p-6 rounded-2xl border border-slate-100/80 shadow-sm flex flex-col space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <HugeiconsIcon icon={GraduationCapIcon} size={18} className="text-purple-500" />
              <h3 className="text-sm font-bold text-slate-800">Pelanggaran Terbanyak</h3>
            </div>
          </div>

          {/* Leaderboard Class List */}
          <div className="space-y-3.5">
            {[
              { rank: 1, name: 'X RPL 1', count: 3 },
              { rank: 2, name: 'XI RPL 1', count: 3 },
              { rank: 3, name: 'X RPL 2', count: 2 },
              { rank: 4, name: 'XII RPL 1', count: 2 },
              { rank: 5, name: 'XI RPL 2', count: 1 },
              { rank: 6, name: 'XII RPL 2', count: 1 },
            ].map((item, i) => (
              <div key={i} className="flex items-center justify-between text-xs">
                <div className="flex items-center gap-3">
                  <span className="w-5 h-5 rounded-full bg-red-50 text-red-600 font-bold text-[10px] flex items-center justify-center border border-red-100">
                    {item.rank}
                  </span>
                  <span className="font-semibold text-slate-700">{item.name}</span>
                </div>
                <span className="w-5 h-5 rounded-full bg-red-500 text-white font-bold text-[10px] flex items-center justify-center">
                  {item.count}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Row 4: Distribusi Tahun Kelahiran Siswa */}
      <div className="bg-white p-6 rounded-2xl border border-slate-100/80 shadow-sm flex flex-col space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <HugeiconsIcon icon={UserGroupIcon} size={18} className="text-blue-500" />
            <h3 className="text-sm font-bold text-slate-800">Distribusi Tahun Kelahiran Siswa</h3>
          </div>
          <span className="px-2.5 py-0.5 rounded-full bg-slate-50 text-[10px] font-semibold text-slate-400 border border-slate-100 select-none">
            4 Tahun Kelahiran
          </span>
        </div>

        {/* Large Bar Chart */}
        <div className="h-[240px] w-full relative">
          <svg viewBox="0 0 640 240" className="w-full h-full">
            {/* Grid Lines */}
            <line x1="50" y1="40" x2="610" y2="40" stroke="#f1f5f9" strokeWidth="1" strokeDasharray="3 3" />
            <line x1="50" y1="75" x2="610" y2="75" stroke="#f1f5f9" strokeWidth="1" strokeDasharray="3 3" />
            <line x1="50" y1="110" x2="610" y2="110" stroke="#f1f5f9" strokeWidth="1" strokeDasharray="3 3" />
            <line x1="50" y1="145" x2="610" y2="145" stroke="#f1f5f9" strokeWidth="1" strokeDasharray="3 3" />
            <line x1="50" y1="180" x2="610" y2="180" stroke="#e2e8f0" strokeWidth="1" />

            {/* Y-Axis Labels */}
            <text x="35" y="44" className="text-[10px] fill-slate-400 font-medium" textAnchor="end">8</text>
            <text x="35" y="79" className="text-[10px] fill-slate-400 font-medium" textAnchor="end">6</text>
            <text x="35" y="114" className="text-[10px] fill-slate-400 font-medium" textAnchor="end">4</text>
            <text x="35" y="149" className="text-[10px] fill-slate-400 font-medium" textAnchor="end">2</text>
            <text x="35" y="184" className="text-[10px] fill-slate-400 font-medium" textAnchor="end">0</text>

            {/* Bars for Birth Years: 2007 (6), 2006 (5), 2008 (5), 2009 (2) */}
            {/* Width=100px. X positions: 2007=80, 2006=215, 2008=350, 2009=485 */}
            {/* Heights: 6 => y=75, height=105; 5 => y=92.5, height=87.5; 2 => y=145, height=35 */}
            <rect x="80" y="75" width="100" height="105" fill="#3b82f6" rx="5" className="transition-all duration-300 hover:fill-blue-600" />
            <text x="130" y="202" className="text-[10px] fill-slate-400 font-semibold" textAnchor="middle">2007</text>

            <rect x="215" y="92.5" width="100" height="87.5" fill="#3b82f6" rx="5" className="transition-all duration-300 hover:fill-blue-600" />
            <text x="265" y="202" className="text-[10px] fill-slate-400 font-semibold" textAnchor="middle">2006</text>

            <rect x="350" y="92.5" width="100" height="87.5" fill="#3b82f6" rx="5" className="transition-all duration-300 hover:fill-blue-600" />
            <text x="400" y="202" className="text-[10px] fill-slate-400 font-semibold" textAnchor="middle">2008</text>

            <rect x="485" y="145" width="100" height="35" fill="#3b82f6" rx="5" className="transition-all duration-300 hover:fill-blue-600" />
            <text x="535" y="202" className="text-[10px] fill-slate-400 font-semibold" textAnchor="middle">2009</text>
          </svg>
        </div>

        {/* Legend with percentages */}
        <div className="flex flex-wrap items-center justify-between pt-4 border-t border-slate-100 text-xs gap-4">
          <p className="text-slate-400 font-medium">Detail Distribusi</p>
          <div className="flex flex-wrap items-center gap-6">
            <div className="flex items-center gap-3">
              <span className="w-2.5 h-2.5 rounded-full bg-blue-500 block"></span>
              <span className="font-semibold text-slate-700">2007</span>
              <span className="text-slate-400 font-medium">6</span>
              <span className="px-1.5 py-0.5 bg-slate-50 text-[10px] text-slate-500 border border-slate-100 rounded font-bold">33.3%</span>
            </div>
            <div className="flex items-center gap-3">
              <span className="w-2.5 h-2.5 rounded-full bg-purple-500 block"></span>
              <span className="font-semibold text-slate-700">2006</span>
              <span className="text-slate-400 font-medium">5</span>
              <span className="px-1.5 py-0.5 bg-slate-50 text-[10px] text-slate-500 border border-slate-100 rounded font-bold">27.8%</span>
            </div>
            <div className="flex items-center gap-3">
              <span className="w-2.5 h-2.5 rounded-full bg-amber-500 block"></span>
              <span className="font-semibold text-slate-700">2008</span>
              <span className="text-slate-400 font-medium">5</span>
              <span className="px-1.5 py-0.5 bg-slate-50 text-[10px] text-slate-500 border border-slate-100 rounded font-bold">27.8%</span>
            </div>
            <div className="flex items-center gap-3">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 block"></span>
              <span className="font-semibold text-slate-700">2009</span>
              <span className="text-slate-400 font-medium">2</span>
              <span className="px-1.5 py-0.5 bg-slate-50 text-[10px] text-slate-500 border border-slate-100 rounded font-bold">11.1%</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
