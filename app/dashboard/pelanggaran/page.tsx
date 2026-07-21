'use client';

import React, { useState, useMemo, useRef, useEffect } from 'react';
import { useApp } from '@/context/AppContext';
import { Violation, Student } from '@/lib/mockData';
import { HugeiconsIcon } from '@hugeicons/react';
import { 
  Search01Icon, 
  Cancel01Icon, 
  Add01Icon, 
  FilterIcon, 
  Camera01Icon, 
  Tick01Icon, 
  Alert01Icon, 
  MoreHorizontalIcon, 
  Download01Icon, 
  File02Icon,
  Image01Icon
} from '@hugeicons/core-free-icons';

export default function PelanggaranPage() {
  const { 
    violations, 
    students, 
    addViolation, 
    updateViolation, 
    deleteViolation, 
    toggleViolationStatus 
  } = useApp();

  // Search & Filters State
  const [search, setSearch] = useState('');
  const [showFilterPanel, setShowFilterPanel] = useState(false);
  const [filterSeverity, setFilterSeverity] = useState('Semua');
  const [filterStatus, setFilterStatus] = useState('Semua');
  const [pageSize, setPageSize] = useState(10);
  const [currentPage, setCurrentPage] = useState(1);

  // Active items for Modals/Menus
  const [activeViolation, setActiveViolation] = useState<Violation | null>(null);
  const [openRowMenuId, setOpenRowMenuId] = useState<string | null>(null);
  const [viewPhotoViolation, setViewPhotoViolation] = useState<Violation | null>(null);

  // Modal State
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);

  // Form State
  const [formStudentId, setFormStudentId] = useState('');
  const [formType, setFormType] = useState('');
  const [formSeverity, setFormSeverity] = useState<'Ringan' | 'Sedang' | 'Berat'>('Ringan');
  const [formPoints, setFormPoints] = useState(5);
  const [formDate, setFormDate] = useState('');
  const [formStatus, setFormStatus] = useState<'Aktif' | 'Selesai'>('Aktif');
  const [formError, setFormError] = useState('');

  const rowMenuRef = useRef<HTMLDivElement>(null);
  const filterRef = useRef<HTMLDivElement>(null);

  // Close menus on click outside
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (rowMenuRef.current && !rowMenuRef.current.contains(event.target as Node)) {
        setOpenRowMenuId(null);
      }
      if (filterRef.current && !filterRef.current.contains(event.target as Node)) {
        // setShowFilterPanel(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Form helpers
  const resetForm = () => {
    setFormStudentId(students[0]?.id || '');
    setFormType('');
    setFormSeverity('Ringan');
    setFormPoints(5);
    setFormDate(new Date().toISOString().split('T')[0]);
    setFormStatus('Aktif');
    setFormError('');
  };

  const handleOpenAddModal = () => {
    resetForm();
    setIsAddModalOpen(true);
  };

  const handleOpenEditModal = (v: Violation) => {
    setActiveViolation(v);
    setFormStudentId(v.studentId);
    setFormType(v.type);
    setFormSeverity(v.severity);
    setFormPoints(v.points);
    setFormDate(v.date);
    setFormStatus(v.status);
    setFormError('');
    setIsEditModalOpen(true);
    setOpenRowMenuId(null);
  };

  const handleOpenDeleteModal = (v: Violation) => {
    setActiveViolation(v);
    setIsDeleteModalOpen(true);
    setOpenRowMenuId(null);
  };

  const handleAddSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormError('');

    if (!formStudentId || !formType || !formDate) {
      setFormError('Semua kolom wajib diisi.');
      return;
    }

    const selectedStudent = students.find(s => s.id === formStudentId);
    if (!selectedStudent) {
      setFormError('Siswa tidak valid.');
      return;
    }

    addViolation({
      studentId: formStudentId,
      studentName: selectedStudent.name,
      nis: selectedStudent.nis,
      class: selectedStudent.class,
      type: formType,
      severity: formSeverity,
      points: Number(formPoints),
      date: formDate,
      status: formStatus
    });

    setIsAddModalOpen(false);
    resetForm();
  };

  const handleEditSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormError('');

    if (!activeViolation) return;

    if (!formStudentId || !formType || !formDate) {
      setFormError('Semua kolom wajib diisi.');
      return;
    }

    const selectedStudent = students.find(s => s.id === formStudentId);
    if (!selectedStudent) {
      setFormError('Siswa tidak valid.');
      return;
    }

    updateViolation(activeViolation.id, {
      studentId: formStudentId,
      studentName: selectedStudent.name,
      nis: selectedStudent.nis,
      class: selectedStudent.class,
      type: formType,
      severity: formSeverity,
      points: Number(formPoints),
      date: formDate,
      status: formStatus
    });

    setIsEditModalOpen(false);
    setActiveViolation(null);
    resetForm();
  };

  const handleDeleteConfirm = () => {
    if (!activeViolation) return;
    deleteViolation(activeViolation.id);
    setIsDeleteModalOpen(false);
    setActiveViolation(null);
  };

  // Export CSV
  const handleExportCSV = () => {
    const headers = ['No', 'Nama Siswa', 'NIS', 'Kelas', 'Jenis Pelanggaran', 'Tingkat', 'Poin', 'Tanggal', 'Status'];
    const rows = filteredViolations.map((v, i) => [
      i + 1,
      v.studentName,
      v.nis,
      v.class,
      v.type,
      v.severity,
      v.points,
      v.date,
      v.status
    ]);

    const csvContent = "data:text/csv;charset=utf-8," 
      + [headers.join(','), ...rows.map(e => e.map(val => `"${val}"`).join(','))].join('\n');
    
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", `Data_Pelanggaran_${new Date().toISOString().slice(0,10)}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  // Export PDF (window print fallback / formatting)
  const handleExportPDF = () => {
    window.print();
  };

  // Filter violations list based on states
  const filteredViolations = useMemo(() => {
    setCurrentPage(1);
    return violations.filter(v => {
      const matchSearch = v.studentName.toLowerCase().includes(search.toLowerCase()) || 
                          v.type.toLowerCase().includes(search.toLowerCase()) ||
                          v.nis.includes(search);
      const matchSeverity = filterSeverity === 'Semua' || v.severity === filterSeverity;
      const matchStatus = filterStatus === 'Semua' || v.status === filterStatus;
      
      return matchSearch && matchSeverity && matchStatus;
    });
  }, [search, filterSeverity, filterStatus, violations]);

  // Paginated list
  const paginatedViolations = useMemo(() => {
    const startIndex = (currentPage - 1) * pageSize;
    return filteredViolations.slice(startIndex, startIndex + pageSize);
  }, [filteredViolations, currentPage, pageSize]);

  // Pagination details
  const totalPages = Math.max(1, Math.ceil(filteredViolations.length / pageSize));
  const startItem = filteredViolations.length === 0 ? 0 : (currentPage - 1) * pageSize + 1;
  const endItem = Math.min(currentPage * pageSize, filteredViolations.length);

  return (
    <div className="space-y-6">
      {/* Printable page layout adjustments */}
      <style jsx global>{`
        @media print {
          aside, header, .no-print {
            display: none !important;
          }
          main {
            padding: 0 !important;
            margin: 0 !important;
            width: 100% !important;
          }
          .print-title {
            display: block !important;
            text-align: center;
            margin-bottom: 20px;
            font-size: 20px;
            font-weight: bold;
          }
        }
      `}</style>

      {/* Print header */}
      <div className="hidden print-title">
        <h2>LAPORAN DATA PELANGGARAN SISWA</h2>
        <h3>SMKN 2 MALANG</h3>
      </div>

      {/* Header Title & Export Buttons */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 no-print">
        <h1 className="text-xl font-bold text-slate-800 tracking-tight">Data Pelanggaran</h1>
        
        {/* Export Buttons */}
        <div className="flex items-center gap-3">
          <button
            onClick={handleExportCSV}
            className="flex items-center gap-1.5 px-3 py-1.5 bg-[#10b981] hover:bg-[#059669] text-white rounded-xl text-xs font-bold transition-all shadow-sm shadow-emerald-500/10 cursor-pointer"
          >
            <HugeiconsIcon icon={Download01Icon} size={14} />
            Export Excel
          </button>
          <button
            onClick={handleExportPDF}
            className="flex items-center gap-1.5 px-3 py-1.5 bg-[#3b82f6] hover:bg-[#2563eb] text-white rounded-xl text-xs font-bold transition-all shadow-sm shadow-blue-500/10 cursor-pointer"
          >
            <HugeiconsIcon icon={File02Icon} size={14} />
            Export PDF
          </button>
        </div>
      </div>

      {/* Filter and Control Bar */}
      <div className="bg-white p-4 rounded-2xl border border-slate-100/80 shadow-sm flex flex-col sm:flex-row gap-4 items-center justify-between no-print">
        {/* Search */}
        <div className="flex items-center gap-2 w-full sm:max-w-xs relative">
          <div className="relative flex-1">
            <span className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
              <HugeiconsIcon icon={Search01Icon} size={16} />
            </span>
            <input
              type="text"
              placeholder="Cari..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-9 pr-4 py-2 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/10 focus:border-blue-500 placeholder-slate-400 transition-all text-slate-700 bg-slate-50/50"
            />
          </div>
          
          {/* Filter Popover Trigger */}
          <div className="relative" ref={filterRef}>
            <button
              onClick={() => setShowFilterPanel(!showFilterPanel)}
              className={`flex items-center gap-1.5 px-3.5 py-2 border rounded-xl text-xs font-bold transition-all cursor-pointer ${
                showFilterPanel || filterSeverity !== 'Semua' || filterStatus !== 'Semua'
                  ? 'border-blue-500 bg-blue-50 text-blue-600'
                  : 'border-slate-200 bg-slate-50/50 text-slate-600 hover:bg-slate-100/70'
              }`}
            >
              <HugeiconsIcon icon={FilterIcon} size={13} />
              Filter
            </button>

            {/* Filter Dropdown */}
            {showFilterPanel && (
              <div className="absolute left-0 sm:right-0 sm:left-auto mt-2 w-56 bg-white border border-slate-100 rounded-2xl shadow-xl p-4 z-50 animate-in fade-in slide-in-from-top-2 duration-200 space-y-3.5">
                {/* Severity */}
                <div className="space-y-1">
                  <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Tingkat</span>
                  <select
                    value={filterSeverity}
                    onChange={(e) => setFilterSeverity(e.target.value)}
                    className="w-full border border-slate-200 rounded-xl px-2 py-1.5 bg-slate-50/50 text-slate-700 font-semibold text-xs focus:outline-none"
                  >
                    <option value="Semua">Semua Tingkat</option>
                    <option value="Ringan">Ringan</option>
                    <option value="Sedang">Sedang</option>
                    <option value="Berat">Berat</option>
                  </select>
                </div>
                {/* Status */}
                <div className="space-y-1">
                  <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Status</span>
                  <select
                    value={filterStatus}
                    onChange={(e) => setFilterStatus(e.target.value)}
                    className="w-full border border-slate-200 rounded-xl px-2 py-1.5 bg-slate-50/50 text-slate-700 font-semibold text-xs focus:outline-none"
                  >
                    <option value="Semua">Semua Status</option>
                    <option value="Aktif">Aktif</option>
                    <option value="Selesai">Selesai</option>
                  </select>
                </div>
                {/* Reset Filters */}
                <button
                  onClick={() => {
                    setFilterSeverity('Semua');
                    setFilterStatus('Semua');
                    setShowFilterPanel(false);
                  }}
                  className="w-full py-1.5 bg-slate-50 hover:bg-slate-100 border border-slate-150 rounded-xl text-[10px] font-bold text-slate-600 transition-colors"
                >
                  Reset Filter
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Page size & Add Button */}
        <div className="flex items-center gap-3 w-full sm:w-auto justify-end">
          {/* Page Sizer */}
          <select
            value={pageSize}
            onChange={(e) => {
              setPageSize(Number(e.target.value));
              setCurrentPage(1);
            }}
            className="border border-slate-200 rounded-xl px-3 py-1.5 bg-slate-50/50 text-slate-700 font-bold text-xs cursor-pointer focus:outline-none"
          >
            <option value={10}>10</option>
            <option value={20}>20</option>
            <option value={50}>50</option>
          </select>

          {/* Add Violation Button */}
          <button
            onClick={handleOpenAddModal}
            className="flex items-center gap-1.5 px-4 py-1.5 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-xs font-bold transition-all shadow-sm shadow-blue-500/10 cursor-pointer"
          >
            <HugeiconsIcon icon={Add01Icon} size={14} />
            Tambah Pelanggaran
          </button>
        </div>
      </div>

      {/* Table Card */}
      <div className="bg-white rounded-2xl border border-slate-100/80 shadow-sm overflow-hidden select-none relative">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-100 text-slate-500 font-semibold text-[10px] uppercase tracking-wider">
                <th className="px-5 py-4 w-12 text-center">No</th>
                <th className="px-5 py-4">Nama Siswa</th>
                <th className="px-5 py-4 w-28">NIS</th>
                <th className="px-5 py-4 w-28">Kelas</th>
                <th className="px-5 py-4">Jenis Pelanggaran</th>
                <th className="px-5 py-4 w-28 text-center">Tingkat</th>
                <th className="px-5 py-4 w-16 text-center">Poin</th>
                <th className="px-5 py-4 w-28 text-center">Tanggal</th>
                <th className="px-5 py-4 w-16 text-center no-print">Foto</th>
                <th className="px-5 py-4 w-24 text-center">Status</th>
                <th className="px-5 py-4 w-16 text-center no-print">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50 text-xs text-slate-600">
              {paginatedViolations.length > 0 ? (
                paginatedViolations.map((v, index) => {
                  const globalNo = (currentPage - 1) * pageSize + index + 1;
                  
                  // Styles for badge severity
                  let severityStyles = 'bg-green-50 text-green-700 border-green-100';
                  if (v.severity === 'Sedang') {
                    severityStyles = 'bg-amber-50 text-amber-700 border-amber-100';
                  } else if (v.severity === 'Berat') {
                    severityStyles = 'bg-red-50 text-red-700 border-red-100';
                  }

                  // Styles for status badge
                  let statusStyles = 'bg-amber-50 text-amber-600 border-amber-100';
                  if (v.status === 'Selesai') {
                    statusStyles = 'bg-green-50 text-green-600 border-green-100';
                  }

                  return (
                    <tr key={v.id} className="hover:bg-slate-50/40 transition-colors">
                      <td className="px-5 py-4 text-center font-medium text-slate-400">
                        {globalNo}
                      </td>
                      <td className="px-5 py-4 font-bold text-slate-800">
                        {v.studentName}
                      </td>
                      <td className="px-5 py-4 font-mono text-slate-400 font-medium">
                        {v.nis}
                      </td>
                      <td className="px-5 py-4 font-bold text-slate-500">
                        {v.class}
                      </td>
                      <td className="px-5 py-4 font-semibold text-slate-700 leading-snug">
                        {v.type}
                      </td>
                      <td className="px-5 py-4 text-center">
                        <span className={`px-2 py-0.5 rounded-full border text-[9px] font-bold ${severityStyles}`}>
                          {v.severity}
                        </span>
                      </td>
                      <td className="px-5 py-4 text-center font-bold text-slate-700">
                        {v.points}
                      </td>
                      <td className="px-5 py-4 text-center font-medium text-slate-400 font-mono">
                        {v.date}
                      </td>
                      <td className="px-5 py-4 text-center no-print">
                        <button
                          onClick={() => setViewPhotoViolation(v)}
                          className="w-7 h-7 rounded-lg bg-blue-50 text-blue-500 hover:bg-blue-100 flex items-center justify-center border border-blue-100 transition-colors cursor-pointer inline-flex"
                        >
                          <HugeiconsIcon icon={Camera01Icon} size={14} />
                        </button>
                      </td>
                      <td className="px-5 py-4 text-center">
                        <span className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full border text-[10px] font-extrabold ${statusStyles}`}>
                          <span className={`w-1 h-1 rounded-full ${v.status === 'Selesai' ? 'bg-green-500' : 'bg-amber-500'}`}></span>
                          {v.status}
                        </span>
                      </td>
                      <td className="px-5 py-4 text-center no-print relative">
                        <button
                          onClick={() => setOpenRowMenuId(openRowMenuId === v.id ? null : v.id)}
                          className="w-7 h-7 rounded-lg hover:bg-slate-100/70 border border-transparent hover:border-slate-150 flex items-center justify-center text-slate-500 transition-all cursor-pointer inline-flex"
                        >
                          <HugeiconsIcon icon={MoreHorizontalIcon} size={14} />
                        </button>

                        {/* Dropdown Action Menu */}
                        {openRowMenuId === v.id && (
                          <div 
                            ref={rowMenuRef}
                            className="absolute right-6 mt-1 w-32 bg-white border border-slate-100 rounded-xl shadow-lg py-1.5 z-40 animate-in fade-in slide-in-from-top-1 duration-150 text-left"
                          >
                            <button
                              onClick={() => handleOpenEditModal(v)}
                              className="w-full px-3 py-1.5 text-xs text-slate-700 hover:bg-slate-50 font-bold transition-colors cursor-pointer"
                            >
                              Edit Data
                            </button>
                            <button
                              onClick={() => {
                                toggleViolationStatus(v.id);
                                setOpenRowMenuId(null);
                              }}
                              className="w-full px-3 py-1.5 text-xs text-slate-700 hover:bg-slate-50 font-bold border-b border-slate-50 transition-colors cursor-pointer"
                            >
                              Ubah Status
                            </button>
                            <button
                              onClick={() => handleOpenDeleteModal(v)}
                              className="w-full px-3 py-1.5 text-xs text-red-500 hover:bg-red-50/50 font-bold transition-colors cursor-pointer"
                            >
                              Hapus
                            </button>
                          </div>
                        )}
                      </td>
                    </tr>
                  );
                })
              ) : (
                <tr>
                  <td colSpan={11} className="px-5 py-12 text-center text-slate-400 font-medium">
                    Tidak ada data pelanggaran ditemukan
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Table Pagination Footer */}
        <div className="p-4 border-t border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-semibold text-slate-400 no-print">
          <p>
            Menampilkan {startItem} sampai {endItem} dari {filteredViolations.length} data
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
      </div>

      {/* ================= MODAL DIALOGS ================= */}

      {/* Photo Preview Modal */}
      {viewPhotoViolation && (
        <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-[24px] border border-slate-100 shadow-2xl w-full max-w-sm overflow-hidden animate-in fade-in zoom-in-95 duration-200">
            <div className="px-6 py-5 border-b border-slate-50 flex items-center justify-between">
              <h3 className="text-sm font-bold text-slate-800">Bukti Pelanggaran</h3>
              <button 
                onClick={() => setViewPhotoViolation(null)}
                className="w-7 h-7 rounded-full bg-slate-50 hover:bg-slate-100 flex items-center justify-center text-slate-400 hover:text-slate-600 transition-all cursor-pointer"
              >
                <HugeiconsIcon icon={Cancel01Icon} size={14} />
              </button>
            </div>
            
            <div className="p-6 space-y-4 flex flex-col items-center">
              {/* Photo Box */}
              <div className="w-full aspect-[4/3] bg-gradient-to-tr from-slate-100 to-slate-200/50 rounded-2xl flex flex-col items-center justify-center text-slate-400 border border-slate-200/60 shadow-inner relative overflow-hidden group">
                {viewPhotoViolation.imageUrl ? (
                  <img 
                    src={viewPhotoViolation.imageUrl} 
                    alt="Bukti pelanggaran" 
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <>
                    <HugeiconsIcon icon={Image01Icon} size={40} className="text-slate-300 group-hover:scale-110 transition-transform duration-300" />
                    <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 mt-2">
                      Belum Ada Lampiran Foto
                    </span>
                  </>
                )}
              </div>

              {/* Detail text */}
              <div className="w-full text-slate-600 space-y-1.5 text-xs text-left bg-slate-50/50 border border-slate-100 rounded-xl p-3.5">
                <p><span className="font-bold text-slate-400">Siswa:</span> {viewPhotoViolation.studentName} ({viewPhotoViolation.nis})</p>
                <p><span className="font-bold text-slate-400">Kelas:</span> {viewPhotoViolation.class}</p>
                <p><span className="font-bold text-slate-400">Pelanggaran:</span> {viewPhotoViolation.type}</p>
                <p><span className="font-bold text-slate-400">Tanggal:</span> {viewPhotoViolation.date}</p>
              </div>

              <button
                onClick={() => setViewPhotoViolation(null)}
                className="w-full py-2 bg-slate-100 hover:bg-slate-200 text-slate-600 rounded-xl text-xs font-bold transition-all cursor-pointer"
              >
                Tutup
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Add Violation Modal */}
      {isAddModalOpen && (
        <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-[24px] border border-slate-100 shadow-2xl w-full max-w-md overflow-hidden animate-in fade-in zoom-in-95 duration-200">
            <div className="px-6 py-5 border-b border-slate-50 flex items-center justify-between">
              <h3 className="text-sm font-bold text-slate-800">Tambah Pelanggaran</h3>
              <button 
                onClick={() => setIsAddModalOpen(false)}
                className="w-7 h-7 rounded-full bg-slate-50 hover:bg-slate-100 flex items-center justify-center text-slate-400 hover:text-slate-600 transition-all cursor-pointer"
              >
                <HugeiconsIcon icon={Cancel01Icon} size={14} />
              </button>
            </div>
            
            <form onSubmit={handleAddSubmit} className="p-6 space-y-4">
              {formError && (
                <div className="p-3 bg-red-50 border border-red-100 rounded-xl text-xs text-red-600 font-medium text-center">
                  {formError}
                </div>
              )}

              {/* Siswa */}
              <div className="space-y-1.5">
                <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wider pl-1">
                  Pilih Siswa
                </label>
                <select
                  value={formStudentId}
                  onChange={(e) => setFormStudentId(e.target.value)}
                  className="w-full px-4 py-2.5 bg-slate-50/50 border border-slate-200 rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-blue-500/10 focus:border-blue-500 text-slate-700 font-semibold cursor-pointer"
                >
                  {students.map(s => (
                    <option key={s.id} value={s.id}>{s.name} ({s.class} - {s.nis})</option>
                  ))}
                </select>
              </div>

              {/* Jenis Pelanggaran */}
              <div className="space-y-1.5">
                <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wider pl-1">
                  Jenis Pelanggaran
                </label>
                <input
                  type="text"
                  value={formType}
                  onChange={(e) => setFormType(e.target.value)}
                  placeholder="Contoh: Tidak Mengerjakan Tugas"
                  className="w-full px-4 py-2 bg-slate-50/50 border border-slate-200 rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-blue-500/10 focus:border-blue-500 text-slate-700 placeholder-slate-400 font-medium"
                />
              </div>

              {/* Tingkat & Poin */}
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wider pl-1">
                    Tingkat
                  </label>
                  <select
                    value={formSeverity}
                    onChange={(e) => setFormSeverity(e.target.value as 'Ringan' | 'Sedang' | 'Berat')}
                    className="w-full px-4 py-2 bg-slate-50/50 border border-slate-200 rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-blue-500/10 focus:border-blue-500 text-slate-700 font-semibold cursor-pointer"
                  >
                    <option value="Ringan">Ringan</option>
                    <option value="Sedang">Sedang</option>
                    <option value="Berat">Berat</option>
                  </select>
                </div>
                <div className="space-y-1.5">
                  <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wider pl-1">
                    Poin
                  </label>
                  <input
                    type="number"
                    value={formPoints}
                    onChange={(e) => setFormPoints(Number(e.target.value))}
                    className="w-full px-4 py-2 bg-slate-50/50 border border-slate-200 rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-blue-500/10 focus:border-blue-500 text-slate-700 font-bold"
                  />
                </div>
              </div>

              {/* Tanggal & Status */}
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wider pl-1">
                    Tanggal
                  </label>
                  <input
                    type="date"
                    value={formDate}
                    onChange={(e) => setFormDate(e.target.value)}
                    className="w-full px-4 py-2 bg-slate-50/50 border border-slate-200 rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-blue-500/10 focus:border-blue-500 text-slate-700 font-medium cursor-pointer"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wider pl-1">
                    Status Awal
                  </label>
                  <select
                    value={formStatus}
                    onChange={(e) => setFormStatus(e.target.value as 'Aktif' | 'Selesai')}
                    className="w-full px-4 py-2 bg-slate-50/50 border border-slate-200 rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-blue-500/10 focus:border-blue-500 text-slate-700 font-semibold cursor-pointer"
                  >
                    <option value="Aktif">Aktif</option>
                    <option value="Selesai">Selesai</option>
                  </select>
                </div>
              </div>

              {/* Form Actions */}
              <div className="flex items-center justify-end gap-3 pt-4 border-t border-slate-50">
                <button
                  type="button"
                  onClick={() => setIsAddModalOpen(false)}
                  className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-600 rounded-xl text-xs font-bold transition-all cursor-pointer"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-xs font-bold transition-all shadow-sm shadow-blue-500/10 cursor-pointer"
                >
                  Simpan Pelanggaran
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Edit Violation Modal */}
      {isEditModalOpen && (
        <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-[24px] border border-slate-100 shadow-2xl w-full max-w-md overflow-hidden animate-in fade-in zoom-in-95 duration-200">
            <div className="px-6 py-5 border-b border-slate-50 flex items-center justify-between">
              <h3 className="text-sm font-bold text-slate-800">Edit Pelanggaran</h3>
              <button 
                onClick={() => setIsEditModalOpen(false)}
                className="w-7 h-7 rounded-full bg-slate-50 hover:bg-slate-100 flex items-center justify-center text-slate-400 hover:text-slate-600 transition-all cursor-pointer"
              >
                <HugeiconsIcon icon={Cancel01Icon} size={14} />
              </button>
            </div>
            
            <form onSubmit={handleEditSubmit} className="p-6 space-y-4">
              {formError && (
                <div className="p-3 bg-red-50 border border-red-100 rounded-xl text-xs text-red-600 font-medium text-center">
                  {formError}
                </div>
              )}

              {/* Siswa */}
              <div className="space-y-1.5">
                <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wider pl-1">
                  Pilih Siswa
                </label>
                <select
                  value={formStudentId}
                  onChange={(e) => setFormStudentId(e.target.value)}
                  className="w-full px-4 py-2.5 bg-slate-50/50 border border-slate-200 rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-blue-500/10 focus:border-blue-500 text-slate-700 font-semibold cursor-pointer"
                >
                  {students.map(s => (
                    <option key={s.id} value={s.id}>{s.name} ({s.class} - {s.nis})</option>
                  ))}
                </select>
              </div>

              {/* Jenis Pelanggaran */}
              <div className="space-y-1.5">
                <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wider pl-1">
                  Jenis Pelanggaran
                </label>
                <input
                  type="text"
                  value={formType}
                  onChange={(e) => setFormType(e.target.value)}
                  placeholder="Contoh: Tidak Mengerjakan Tugas"
                  className="w-full px-4 py-2 bg-slate-50/50 border border-slate-200 rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-blue-500/10 focus:border-blue-500 text-slate-700 placeholder-slate-400 font-medium"
                />
              </div>

              {/* Tingkat & Poin */}
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wider pl-1">
                    Tingkat
                  </label>
                  <select
                    value={formSeverity}
                    onChange={(e) => setFormSeverity(e.target.value as 'Ringan' | 'Sedang' | 'Berat')}
                    className="w-full px-4 py-2 bg-slate-50/50 border border-slate-200 rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-blue-500/10 focus:border-blue-500 text-slate-700 font-semibold cursor-pointer"
                  >
                    <option value="Ringan">Ringan</option>
                    <option value="Sedang">Sedang</option>
                    <option value="Berat">Berat</option>
                  </select>
                </div>
                <div className="space-y-1.5">
                  <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wider pl-1">
                    Poin
                  </label>
                  <input
                    type="number"
                    value={formPoints}
                    onChange={(e) => setFormPoints(Number(e.target.value))}
                    className="w-full px-4 py-2 bg-slate-50/50 border border-slate-200 rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-blue-500/10 focus:border-blue-500 text-slate-700 font-bold"
                  />
                </div>
              </div>

              {/* Tanggal & Status */}
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wider pl-1">
                    Tanggal
                  </label>
                  <input
                    type="date"
                    value={formDate}
                    onChange={(e) => setFormDate(e.target.value)}
                    className="w-full px-4 py-2 bg-slate-50/50 border border-slate-200 rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-blue-500/10 focus:border-blue-500 text-slate-700 font-medium cursor-pointer"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wider pl-1">
                    Status
                  </label>
                  <select
                    value={formStatus}
                    onChange={(e) => setFormStatus(e.target.value as 'Aktif' | 'Selesai')}
                    className="w-full px-4 py-2 bg-slate-50/50 border border-slate-200 rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-blue-500/10 focus:border-blue-500 text-slate-700 font-semibold cursor-pointer"
                  >
                    <option value="Aktif">Aktif</option>
                    <option value="Selesai">Selesai</option>
                  </select>
                </div>
              </div>

              {/* Form Actions */}
              <div className="flex items-center justify-end gap-3 pt-4 border-t border-slate-50">
                <button
                  type="button"
                  onClick={() => setIsEditModalOpen(false)}
                  className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-600 rounded-xl text-xs font-bold transition-all cursor-pointer"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-[#eab308] hover:bg-[#ca8a04] text-white rounded-xl text-xs font-bold transition-all shadow-sm shadow-yellow-500/10 cursor-pointer"
                >
                  Simpan Perubahan
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Delete Violation Modal */}
      {isDeleteModalOpen && (
        <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-[24px] border border-slate-100 shadow-2xl w-full max-w-sm overflow-hidden animate-in fade-in zoom-in-95 duration-200">
            <div className="px-6 py-5 border-b border-slate-50 flex items-center justify-between bg-red-50/30">
              <h3 className="text-sm font-bold text-red-600">Hapus Pelanggaran</h3>
              <button 
                onClick={() => setIsDeleteModalOpen(false)}
                className="w-7 h-7 rounded-full bg-white hover:bg-slate-100 flex items-center justify-center text-slate-400 hover:text-slate-600 transition-all cursor-pointer border border-slate-100"
              >
                <HugeiconsIcon icon={Cancel01Icon} size={14} />
              </button>
            </div>
            
            <div className="p-6 space-y-4">
              <p className="text-xs text-slate-500 leading-relaxed font-semibold">
                Apakah Anda yakin ingin menghapus catatan pelanggaran milik{' '}
                <span className="text-slate-800 font-extrabold">"{activeViolation?.studentName}"</span>?
                <br />
                Tindakan ini tidak dapat dibatalkan.
              </p>

              {/* Form Actions */}
              <div className="flex items-center justify-end gap-3 pt-4 border-t border-slate-50">
                <button
                  onClick={() => setIsDeleteModalOpen(false)}
                  className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-600 rounded-xl text-xs font-bold transition-all cursor-pointer"
                >
                  Batal
                </button>
                <button
                  onClick={handleDeleteConfirm}
                  className="px-4 py-2 bg-red-600 hover:bg-red-700 text-white rounded-xl text-xs font-bold transition-all shadow-sm shadow-red-500/10 cursor-pointer"
                >
                  Hapus Permanen
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
