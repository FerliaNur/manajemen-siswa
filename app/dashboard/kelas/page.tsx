'use client';

import React, { useState, useMemo, useEffect, useCallback } from 'react';
import { useApp } from '@/context/AppContext';
import { supabase, isSupabaseConfigured } from '@/lib/supabaseClient';
import { Class } from '@/lib/mockData';
import { HugeiconsIcon } from '@hugeicons/react';
import { 
  Search01Icon, 
  Cancel01Icon, 
  Add01Icon, 
  Edit01Icon, 
  Delete02Icon,
  Database02Icon,
  Loading03Icon,
} from '@hugeicons/core-free-icons';

// Data awal default jika tabel masih kosong
const DEFAULT_KELAS = [
  { id: 'C01', name: 'X RPL 1' },
  { id: 'C02', name: 'X RPL 2' },
  { id: 'C03', name: 'XI RPL 1' },
  { id: 'C04', name: 'XI RPL 2' },
  { id: 'C05', name: 'XII RPL 1' },
  { id: 'C06', name: 'XII RPL 2' },
];

export default function KelasPage() {
  const { classes, students, addClass, updateClass, deleteClass, loading: contextLoading } = useApp();

  // Local fetch state
  const [fetchLoading, setFetchLoading] = useState(false);
  const [seeding, setSeeding] = useState(false);
  const [seedSuccess, setSeedSuccess] = useState(false);
  const [localClasses, setLocalClasses] = useState<Class[]>([]);
  const [dataSource, setDataSource] = useState<'context' | 'supabase'>('context');

  // Search & Pagination State
  const [search, setSearch] = useState('');
  const [pageSize, setPageSize] = useState(10);
  const [currentPage, setCurrentPage] = useState(1);

  // Modal State
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [activeClass, setActiveClass] = useState<Class | null>(null);

  // Form State
  const [formName, setFormName] = useState('');
  const [formError, setFormError] = useState('');

  // ─── Fetch from Supabase directly ──────────────────────────────────────────
  const fetchFromSupabase = useCallback(async () => {
    if (!isSupabaseConfigured()) return;
    setFetchLoading(true);
    try {
      const { data, error } = await supabase.from('kelas').select('*').order('name');
      if (!error && data) {
        setLocalClasses(data.map(c => ({ id: c.id, name: c.name })));
        setDataSource('supabase');
      }
    } catch (err) {
      console.error('Fetch kelas error:', err);
    } finally {
      setFetchLoading(false);
    }
  }, []);

  useEffect(() => {
    if (!contextLoading) {
      if (isSupabaseConfigured()) {
        fetchFromSupabase();
      } else {
        setLocalClasses(classes);
        setDataSource('context');
      }
    }
  }, [contextLoading, classes, fetchFromSupabase]);

  // Sync local classes when AppContext classes changes (for local mode)
  useEffect(() => {
    if (!isSupabaseConfigured()) {
      setLocalClasses(classes);
    }
  }, [classes]);

  // ─── Seed Default Data ─────────────────────────────────────────────────────
  const handleSeedData = async () => {
    setSeeding(true);
    setSeedSuccess(false);
    try {
      if (isSupabaseConfigured()) {
        // Insert directly to Supabase
        const { error } = await supabase
          .from('kelas')
          .upsert(DEFAULT_KELAS, { onConflict: 'id' });
        if (!error) {
          await fetchFromSupabase();
          setSeedSuccess(true);
          setTimeout(() => setSeedSuccess(false), 3000);
        }
      } else {
        // Seed via AppContext (localStorage)
        DEFAULT_KELAS.forEach(k => {
          if (!classes.some(c => c.name === k.name)) {
            addClass(k.name);
          }
        });
        setSeedSuccess(true);
        setTimeout(() => setSeedSuccess(false), 3000);
      }
    } catch (err) {
      console.error('Seed error:', err);
    } finally {
      setSeeding(false);
    }
  };

  // ─── Display data: prefer localClasses (Supabase fetch) over context ───────
  const displayClasses = dataSource === 'supabase' ? localClasses : classes;
  const isEmpty = !contextLoading && !fetchLoading && displayClasses.length === 0;

  // ─── Helpers ───────────────────────────────────────────────────────────────
  const resetForm = () => {
    setFormName('');
    setFormError('');
  };

  const handleOpenAddModal = () => {
    resetForm();
    setIsAddModalOpen(true);
  };

  const handleOpenEditModal = (cls: Class) => {
    setActiveClass(cls);
    setFormName(cls.name);
    setFormError('');
    setIsEditModalOpen(true);
  };

  const handleOpenDeleteModal = (cls: Class) => {
    setActiveClass(cls);
    setIsDeleteModalOpen(true);
  };

  // ─── CRUD Handlers ─────────────────────────────────────────────────────────
  const handleAddSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormError('');
    if (!formName.trim()) {
      setFormError('Nama kelas tidak boleh kosong.');
      return;
    }
    if (displayClasses.some(c => c.name.toLowerCase() === formName.trim().toLowerCase())) {
      setFormError('Nama kelas sudah ada.');
      return;
    }
    addClass(formName.trim());
    setIsAddModalOpen(false);
    resetForm();
    // Refresh from Supabase after short delay
    if (isSupabaseConfigured()) {
      setTimeout(() => fetchFromSupabase(), 500);
    }
  };

  const handleEditSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormError('');
    if (!activeClass) return;
    if (!formName.trim()) {
      setFormError('Nama kelas tidak boleh kosong.');
      return;
    }
    if (displayClasses.some(c => c.name.toLowerCase() === formName.trim().toLowerCase() && c.id !== activeClass.id)) {
      setFormError('Nama kelas sudah ada untuk kelas lain.');
      return;
    }
    updateClass(activeClass.id, formName.trim());
    setIsEditModalOpen(false);
    setActiveClass(null);
    resetForm();
    if (isSupabaseConfigured()) {
      setTimeout(() => fetchFromSupabase(), 500);
    }
  };

  const handleDeleteConfirm = () => {
    if (!activeClass) return;
    deleteClass(activeClass.id);
    setIsDeleteModalOpen(false);
    setActiveClass(null);
    if (isSupabaseConfigured()) {
      setTimeout(() => fetchFromSupabase(), 500);
    }
  };

  // ─── Filter & Pagination ───────────────────────────────────────────────────
  const filteredClasses = useMemo(() => {
    setCurrentPage(1);
    return displayClasses.filter(c =>
      c.name.toLowerCase().includes(search.toLowerCase())
    );
  }, [search, displayClasses]);

  const paginatedClasses = useMemo(() => {
    const startIndex = (currentPage - 1) * pageSize;
    return filteredClasses.slice(startIndex, startIndex + pageSize);
  }, [filteredClasses, currentPage, pageSize]);

  const totalPages = Math.max(1, Math.ceil(filteredClasses.length / pageSize));
  const startItem = filteredClasses.length === 0 ? 0 : (currentPage - 1) * pageSize + 1;
  const endItem = Math.min(currentPage * pageSize, filteredClasses.length);

  const getStudentCount = (className: string) =>
    students.filter(s => s.class === className).length;

  const isLoading = contextLoading || fetchLoading;

  // ─── Skeleton Row ──────────────────────────────────────────────────────────
  const SkeletonRow = () => (
    <tr className="animate-pulse">
      <td className="px-6 py-4 text-center"><div className="h-3 w-6 bg-slate-100 rounded mx-auto" /></td>
      <td className="px-6 py-4"><div className="h-3 w-32 bg-slate-100 rounded" /></td>
      <td className="px-6 py-4 text-center"><div className="h-3 w-8 bg-slate-100 rounded mx-auto" /></td>
      <td className="px-6 py-4"><div className="flex justify-center gap-2"><div className="h-7 w-14 bg-slate-100 rounded-lg" /><div className="h-7 w-14 bg-slate-100 rounded-lg" /></div></td>
    </tr>
  );

  return (
    <div className="space-y-6">
      {/* Title */}
      <div className="flex items-center justify-between">
        <h1 className="text-xl font-bold text-slate-800 tracking-tight">Data Kelas</h1>
        <div className="flex items-center gap-2 text-[10px] font-semibold px-2.5 py-1 rounded-lg bg-slate-100 text-slate-500">
          <HugeiconsIcon icon={Database02Icon} size={12} />
          {isSupabaseConfigured() ? 'Supabase' : 'Local'}
        </div>
      </div>

      {/* Seed Success Banner */}
      {seedSuccess && (
        <div className="p-3 bg-green-50 border border-green-100 rounded-xl text-xs text-green-700 font-semibold text-center animate-pulse">
          ✓ Data berhasil diisi ke database!
        </div>
      )}

      {/* Control Bar */}
      <div className="bg-white p-4 rounded-2xl border border-slate-100/80 shadow-sm flex flex-col sm:flex-row gap-4 items-center justify-between">
        {/* Search */}
        <div className="relative w-full sm:max-w-xs">
          <span className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
            <HugeiconsIcon icon={Search01Icon} size={16} />
          </span>
          <input
            type="text"
            placeholder="Cari nama kelas..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-9 pr-4 py-2 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/10 focus:border-blue-500 placeholder-slate-400 transition-all text-slate-700 bg-slate-50/50"
          />
        </div>

        <div className="flex items-center gap-3 w-full sm:w-auto justify-end">
          {/* Page Sizer */}
          <select
            value={pageSize}
            onChange={(e) => { setPageSize(Number(e.target.value)); setCurrentPage(1); }}
            className="border border-slate-200 rounded-xl px-3 py-1.5 bg-slate-50/50 text-slate-700 font-bold text-xs cursor-pointer focus:outline-none"
          >
            <option value={10}>10</option>
            <option value={20}>20</option>
            <option value={50}>50</option>
          </select>

          {/* Add Button */}
          <button
            onClick={handleOpenAddModal}
            className="flex items-center gap-1.5 px-4 py-1.5 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-xs font-bold transition-all shadow-sm shadow-blue-500/10 cursor-pointer"
          >
            <HugeiconsIcon icon={Add01Icon} size={14} />
            Tambah Kelas
          </button>
        </div>
      </div>

      {/* Table Card */}
      <div className="bg-white rounded-2xl border border-slate-100/80 shadow-sm overflow-hidden select-none max-w-4xl">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-100 text-slate-500 font-semibold text-[10px] uppercase tracking-wider">
                <th className="px-6 py-4 w-16 text-center">No</th>
                <th className="px-6 py-4">Nama Kelas</th>
                <th className="px-6 py-4 w-32 text-center">Jumlah Siswa</th>
                <th className="px-6 py-4 w-48 text-center">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50 text-xs text-slate-600">
              {isLoading ? (
                // Skeleton loading rows
                Array.from({ length: 5 }).map((_, i) => <SkeletonRow key={i} />)
              ) : isEmpty ? (
                // Empty state with seed option
                <tr>
                  <td colSpan={4} className="px-6 py-16 text-center">
                    <div className="flex flex-col items-center gap-4">
                      <div className="w-14 h-14 rounded-full bg-slate-50 border border-slate-100 flex items-center justify-center text-slate-300">
                        <HugeiconsIcon icon={Database02Icon} size={28} />
                      </div>
                      <div>
                        <p className="text-sm font-bold text-slate-500">Tabel kelas masih kosong</p>
                        <p className="text-xs text-slate-400 mt-1">Isi dengan data awal atau tambah kelas secara manual.</p>
                      </div>
                      <button
                        onClick={handleSeedData}
                        disabled={seeding}
                        className="flex items-center gap-2 px-5 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-xs font-bold transition-all shadow-sm shadow-blue-500/10 cursor-pointer disabled:opacity-60"
                      >
                        {seeding ? (
                          <><HugeiconsIcon icon={Loading03Icon} size={13} className="animate-spin" /> Mengisi Data...</>
                        ) : (
                          <><HugeiconsIcon icon={Database02Icon} size={13} /> Isi Data Awal (6 Kelas)</>
                        )}
                      </button>
                    </div>
                  </td>
                </tr>
              ) : paginatedClasses.length > 0 ? (
                paginatedClasses.map((cls, index) => {
                  const globalNo = (currentPage - 1) * pageSize + index + 1;
                  const studentCount = getStudentCount(cls.name);
                  return (
                    <tr key={cls.id} className="hover:bg-slate-50/40 transition-colors">
                      <td className="px-6 py-4 text-center font-medium text-slate-400">{globalNo}</td>
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 rounded-lg bg-blue-50 border border-blue-100 flex items-center justify-center text-blue-600 font-black text-[10px] select-none shrink-0">
                            {cls.name.split(' ')[0]}
                          </div>
                          <span className="font-bold text-slate-800">{cls.name}</span>
                        </div>
                      </td>
                      <td className="px-6 py-4 text-center">
                        <span className={`inline-flex items-center justify-center w-7 h-7 rounded-full text-[11px] font-black ${
                          studentCount > 0 
                            ? 'bg-blue-50 text-blue-700 border border-blue-100' 
                            : 'bg-slate-50 text-slate-400 border border-slate-100'
                        }`}>
                          {studentCount}
                        </span>
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex justify-center items-center gap-2">
                          <button
                            onClick={() => handleOpenEditModal(cls)}
                            className="flex items-center gap-1 px-3 py-1.5 bg-[#eab308] hover:bg-[#ca8a04] text-white rounded-lg text-[10px] font-bold transition-all shadow-sm shadow-yellow-500/10 cursor-pointer"
                          >
                            <HugeiconsIcon icon={Edit01Icon} size={11} />
                            Edit
                          </button>
                          <button
                            onClick={() => handleOpenDeleteModal(cls)}
                            className="flex items-center gap-1 px-3 py-1.5 bg-[#ef4444] hover:bg-[#dc2626] text-white rounded-lg text-[10px] font-bold transition-all shadow-sm shadow-red-500/10 cursor-pointer"
                          >
                            <HugeiconsIcon icon={Delete02Icon} size={11} />
                            Hapus
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })
              ) : (
                <tr>
                  <td colSpan={4} className="px-6 py-12 text-center text-slate-400 font-medium text-xs">
                    Tidak ada kelas yang cocok dengan pencarian &ldquo;{search}&rdquo;
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination Footer */}
        {!isLoading && !isEmpty && (
          <div className="p-4 border-t border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-semibold text-slate-400">
            <p>
              Menampilkan {startItem} sampai {endItem} dari {filteredClasses.length} data
              {isSupabaseConfigured() && (
                <button
                  onClick={fetchFromSupabase}
                  className="ml-3 text-blue-500 hover:underline font-bold cursor-pointer"
                >
                  Refresh
                </button>
              )}
            </p>
            <div className="flex items-center gap-2">
              <button
                onClick={() => setCurrentPage(prev => Math.max(1, prev - 1))}
                disabled={currentPage === 1}
                className="px-3.5 py-1.5 border border-slate-200 rounded-xl hover:bg-slate-50 transition-colors disabled:opacity-50 disabled:hover:bg-transparent cursor-pointer disabled:cursor-not-allowed text-slate-600"
              >
                &lt; Sebelumnya
              </button>
              <span className="px-3 py-1.5 bg-slate-50 border border-slate-100 rounded-xl text-slate-700">
                {currentPage} / {totalPages}
              </span>
              <button
                onClick={() => setCurrentPage(prev => Math.min(totalPages, prev + 1))}
                disabled={currentPage === totalPages}
                className="px-3.5 py-1.5 border border-slate-200 rounded-xl hover:bg-slate-50 transition-colors disabled:opacity-50 disabled:hover:bg-transparent cursor-pointer disabled:cursor-not-allowed text-slate-600"
              >
                Berikutnya &gt;
              </button>
            </div>
          </div>
        )}
      </div>

      {/* ── MODALS ── */}

      {/* Add Modal */}
      {isAddModalOpen && (
        <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-[24px] border border-slate-100 shadow-2xl w-full max-w-sm overflow-hidden animate-in fade-in zoom-in-95 duration-200">
            <div className="px-6 py-5 border-b border-slate-50 flex items-center justify-between">
              <h3 className="text-sm font-bold text-slate-800">Tambah Kelas</h3>
              <button onClick={() => setIsAddModalOpen(false)} className="w-7 h-7 rounded-full bg-slate-50 hover:bg-slate-100 flex items-center justify-center text-slate-400 hover:text-slate-600 transition-all cursor-pointer">
                <HugeiconsIcon icon={Cancel01Icon} size={14} />
              </button>
            </div>
            <form onSubmit={handleAddSubmit} className="p-6 space-y-4">
              {formError && (
                <div className="p-3 bg-red-50 border border-red-100 rounded-xl text-xs text-red-600 font-medium text-center">{formError}</div>
              )}
              <div className="space-y-1.5">
                <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wider pl-1">Nama Kelas</label>
                <input
                  type="text"
                  value={formName}
                  onChange={(e) => setFormName(e.target.value)}
                  placeholder="Contoh: X RPL 1"
                  autoFocus
                  className="w-full px-4 py-2.5 bg-slate-50/50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/10 focus:border-blue-500 text-slate-700 placeholder-slate-400 font-bold"
                />
              </div>
              <div className="flex items-center justify-end gap-3 pt-4 border-t border-slate-50">
                <button type="button" onClick={() => setIsAddModalOpen(false)} className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-600 rounded-xl text-xs font-bold transition-all cursor-pointer">Batal</button>
                <button type="submit" className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-xs font-bold transition-all shadow-sm shadow-blue-500/10 cursor-pointer">Simpan</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Edit Modal */}
      {isEditModalOpen && (
        <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-[24px] border border-slate-100 shadow-2xl w-full max-w-sm overflow-hidden animate-in fade-in zoom-in-95 duration-200">
            <div className="px-6 py-5 border-b border-slate-50 flex items-center justify-between">
              <h3 className="text-sm font-bold text-slate-800">Edit Kelas</h3>
              <button onClick={() => setIsEditModalOpen(false)} className="w-7 h-7 rounded-full bg-slate-50 hover:bg-slate-100 flex items-center justify-center text-slate-400 hover:text-slate-600 transition-all cursor-pointer">
                <HugeiconsIcon icon={Cancel01Icon} size={14} />
              </button>
            </div>
            <form onSubmit={handleEditSubmit} className="p-6 space-y-4">
              {formError && (
                <div className="p-3 bg-red-50 border border-red-100 rounded-xl text-xs text-red-600 font-medium text-center">{formError}</div>
              )}
              <div className="space-y-1.5">
                <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wider pl-1">Nama Kelas</label>
                <input
                  type="text"
                  value={formName}
                  onChange={(e) => setFormName(e.target.value)}
                  placeholder="Contoh: X RPL 1"
                  autoFocus
                  className="w-full px-4 py-2.5 bg-slate-50/50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/10 focus:border-blue-500 text-slate-700 placeholder-slate-400 font-bold"
                />
              </div>
              <div className="flex items-center justify-end gap-3 pt-4 border-t border-slate-50">
                <button type="button" onClick={() => setIsEditModalOpen(false)} className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-600 rounded-xl text-xs font-bold transition-all cursor-pointer">Batal</button>
                <button type="submit" className="px-4 py-2 bg-[#eab308] hover:bg-[#ca8a04] text-white rounded-xl text-xs font-bold transition-all shadow-sm shadow-yellow-500/10 cursor-pointer">Simpan Perubahan</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Delete Modal */}
      {isDeleteModalOpen && (
        <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-[24px] border border-slate-100 shadow-2xl w-full max-w-sm overflow-hidden animate-in fade-in zoom-in-95 duration-200">
            <div className="px-6 py-5 border-b border-slate-50 flex items-center justify-between bg-red-50/30">
              <h3 className="text-sm font-bold text-red-600">Hapus Kelas</h3>
              <button onClick={() => setIsDeleteModalOpen(false)} className="w-7 h-7 rounded-full bg-white hover:bg-slate-100 flex items-center justify-center text-slate-400 hover:text-slate-600 transition-all cursor-pointer border border-slate-100">
                <HugeiconsIcon icon={Cancel01Icon} size={14} />
              </button>
            </div>
            <div className="p-6 space-y-4">
              <p className="text-xs text-slate-500 leading-relaxed font-semibold">
                Apakah Anda yakin ingin menghapus kelas{' '}
                <span className="text-slate-800 font-extrabold">&ldquo;{activeClass?.name}&rdquo;</span>?<br />
                <span className="text-red-500 font-bold">Peringatan:</span> Semua siswa dan pelanggaran yang terkait kelas ini juga akan dihapus!
              </p>
              <div className="flex items-center justify-end gap-3 pt-4 border-t border-slate-50">
                <button onClick={() => setIsDeleteModalOpen(false)} className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-600 rounded-xl text-xs font-bold transition-all cursor-pointer">Batal</button>
                <button onClick={handleDeleteConfirm} className="px-4 py-2 bg-red-600 hover:bg-red-700 text-white rounded-xl text-xs font-bold transition-all shadow-sm shadow-red-500/10 cursor-pointer">Hapus Permanen</button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
