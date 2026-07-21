'use client';

import React, { useState, useMemo } from 'react';
import { useApp } from '@/context/AppContext';
import { Student } from '@/lib/mockData';
import { HugeiconsIcon } from '@hugeicons/react';
import { 
  Search01Icon, 
  Cancel01Icon, 
  Add01Icon, 
  Edit01Icon, 
  Delete02Icon 
} from '@hugeicons/core-free-icons';

export default function SiswaPage() {
  const { students, classes, addStudent, updateStudent, deleteStudent } = useApp();

  // Search & Filter State
  const [search, setSearch] = useState('');
  const [selectedClass, setSelectedClass] = useState('Semua Kelas');
  const [pageSize, setPageSize] = useState(10);
  const [currentPage, setCurrentPage] = useState(1);

  // Modal State
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  
  // Active student for edit/delete
  const [activeStudent, setActiveStudent] = useState<Student | null>(null);

  // Form State
  const [formName, setFormName] = useState('');
  const [formNis, setFormNis] = useState('');
  const [formClass, setFormClass] = useState('');
  const [formGender, setFormGender] = useState<'L' | 'P'>('L');
  const [formBirthDate, setFormBirthDate] = useState('');
  const [formError, setFormError] = useState('');

  // Reset form helper
  const resetForm = () => {
    setFormName('');
    setFormNis('');
    setFormClass(classes[0]?.name || '');
    setFormGender('L');
    setFormBirthDate('');
    setFormError('');
  };

  // Open add modal
  const handleOpenAddModal = () => {
    resetForm();
    setIsAddModalOpen(true);
  };

  // Open edit modal
  const handleOpenEditModal = (student: Student) => {
    setActiveStudent(student);
    setFormName(student.name);
    setFormNis(student.nis);
    setFormClass(student.class);
    setFormGender(student.gender);
    setFormBirthDate(student.birthDate);
    setFormError('');
    setIsEditModalOpen(true);
  };

  // Open delete modal
  const handleOpenDeleteModal = (student: Student) => {
    setActiveStudent(student);
    setIsDeleteModalOpen(true);
  };

  // Handle Add Student
  const handleAddSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormError('');

    if (!formName || !formNis || !formClass || !formBirthDate) {
      setFormError('Semua kolom wajib diisi.');
      return;
    }

    // Check duplicate NIS
    if (students.some(s => s.nis === formNis)) {
      setFormError('NIS sudah terdaftar.');
      return;
    }

    addStudent({
      name: formName,
      nis: formNis,
      class: formClass,
      gender: formGender,
      birthDate: formBirthDate
    });

    setIsAddModalOpen(false);
    resetForm();
  };

  // Handle Edit Student
  const handleEditSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormError('');

    if (!activeStudent) return;

    if (!formName || !formNis || !formClass || !formBirthDate) {
      setFormError('Semua kolom wajib diisi.');
      return;
    }

    // Check duplicate NIS (ignoring active student)
    if (students.some(s => s.nis === formNis && s.id !== activeStudent.id)) {
      setFormError('NIS sudah terdaftar untuk siswa lain.');
      return;
    }

    updateStudent(activeStudent.id, {
      name: formName,
      nis: formNis,
      class: formClass,
      gender: formGender,
      birthDate: formBirthDate
    });

    setIsEditModalOpen(false);
    setActiveStudent(null);
    resetForm();
  };

  // Handle Delete Student
  const handleDeleteConfirm = () => {
    if (!activeStudent) return;
    deleteStudent(activeStudent.id);
    setIsDeleteModalOpen(false);
    setActiveStudent(null);
  };

  // Filter students based on search and class filter
  const filteredStudents = useMemo(() => {
    setCurrentPage(1); // Reset page on filter
    return students.filter(student => {
      const matchSearch = student.name.toLowerCase().includes(search.toLowerCase()) || 
                          student.nis.includes(search);
      const matchClass = selectedClass === 'Semua Kelas' || student.class === selectedClass;
      return matchSearch && matchClass;
    });
  }, [search, selectedClass, students]);

  // Paginated students
  const paginatedStudents = useMemo(() => {
    const startIndex = (currentPage - 1) * pageSize;
    return filteredStudents.slice(startIndex, startIndex + pageSize);
  }, [filteredStudents, currentPage, pageSize]);

  // Page count
  const totalPages = Math.max(1, Math.ceil(filteredStudents.length / pageSize));

  // Range info
  const startItem = filteredStudents.length === 0 ? 0 : (currentPage - 1) * pageSize + 1;
  const endItem = Math.min(currentPage * pageSize, filteredStudents.length);

  return (
    <div className="space-y-6">
      {/* Title */}
      <h1 className="text-xl font-bold text-slate-800 tracking-tight">Siswa</h1>

      {/* Control Bar */}
      <div className="bg-white p-4 rounded-2xl border border-slate-100/80 shadow-sm flex flex-col sm:flex-row gap-4 items-center justify-between">
        {/* Search */}
        <div className="relative w-full sm:max-w-xs">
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

        {/* Filters and Add Button */}
        <div className="flex flex-wrap items-center gap-3 w-full sm:w-auto justify-end">
          {/* Class Filter */}
          <div className="flex items-center gap-2 border border-slate-200 rounded-xl px-3 py-1.5 bg-slate-50/50 text-slate-600 text-xs">
            <span className="font-semibold text-slate-400">Filter by Kelas:</span>
            <select
              value={selectedClass}
              onChange={(e) => setSelectedClass(e.target.value)}
              className="bg-transparent focus:outline-none font-bold text-slate-700 cursor-pointer text-xs"
            >
              <option value="Semua Kelas">Semua Kelas</option>
              {classes.map(c => (
                <option key={c.id} value={c.name}>{c.name}</option>
              ))}
            </select>
          </div>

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

          {/* Add Student Button */}
          <button
            onClick={handleOpenAddModal}
            className="flex items-center gap-1.5 px-4 py-1.5 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-xs font-bold transition-all shadow-sm shadow-blue-500/10 cursor-pointer"
          >
            <HugeiconsIcon icon={Add01Icon} size={14} />
            Tambah Siswa
          </button>
        </div>
      </div>

      {/* Table Card */}
      <div className="bg-white rounded-2xl border border-slate-100/80 shadow-sm overflow-hidden select-none">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-100 text-slate-500 font-semibold text-[10px] uppercase tracking-wider">
                <th className="px-6 py-4 w-16 text-center">NO</th>
                <th className="px-6 py-4">NAMA</th>
                <th className="px-6 py-4 w-32">NIS</th>
                <th className="px-6 py-4 w-36">KELAS</th>
                <th className="px-6 py-4 w-36">JENIS KELAMIN</th>
                <th className="px-6 py-4 w-44">TANGGAL LAHIR</th>
                <th className="px-6 py-4 w-44 text-center">AKSI</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50 text-xs text-slate-600">
              {paginatedStudents.length > 0 ? (
                paginatedStudents.map((student, index) => {
                  const globalNo = (currentPage - 1) * pageSize + index + 1;
                  return (
                    <tr key={student.id} className="hover:bg-slate-50/40 transition-colors">
                      <td className="px-6 py-4.5 text-center font-medium text-slate-400">
                        {globalNo}
                      </td>
                      <td className="px-6 py-4.5 font-bold text-slate-800">
                        {student.name}
                      </td>
                      <td className="px-6 py-4.5 font-mono text-slate-400 font-medium">
                        {student.nis}
                      </td>
                      <td className="px-6 py-4.5 font-bold text-[#b45309] bg-amber-50/20 max-w-[120px] rounded-lg px-2 py-0.5 mt-4 inline-block text-center border border-amber-100/40">
                        {student.class}
                      </td>
                      <td className="px-6 py-4.5 font-semibold text-slate-500">
                        {student.gender}
                      </td>
                      <td className="px-6 py-4.5 font-medium text-slate-400">
                        {student.birthDate}
                      </td>
                      <td className="px-6 py-4.5">
                        <div className="flex justify-center items-center gap-2">
                          <button
                            onClick={() => handleOpenEditModal(student)}
                            className="flex items-center gap-1 px-3 py-1.5 bg-[#eab308] hover:bg-[#ca8a04] text-white rounded-lg text-[10px] font-bold transition-all shadow-sm shadow-yellow-500/10 cursor-pointer"
                          >
                            <HugeiconsIcon icon={Edit01Icon} size={11} />
                            Edit
                          </button>
                          <button
                            onClick={() => handleOpenDeleteModal(student)}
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
                  <td colSpan={7} className="px-6 py-12 text-center text-slate-400 font-medium">
                    Tidak ada data siswa ditemukan
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Table Pagination Footer */}
        <div className="p-4 border-t border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-semibold text-slate-400">
          <p>
            Menampilkan {startItem} sampai {endItem} dari {filteredStudents.length} data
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

      {/* Add Student Modal */}
      {isAddModalOpen && (
        <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-[24px] border border-slate-100 shadow-2xl w-full max-w-md overflow-hidden animate-in fade-in zoom-in-95 duration-200">
            <div className="px-6 py-5 border-b border-slate-50 flex items-center justify-between">
              <h3 className="text-sm font-bold text-slate-800">Tambah Siswa</h3>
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

              {/* Nama Lengkap */}
              <div className="space-y-1.5">
                <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wider pl-1">
                  Nama Lengkap
                </label>
                <input
                  type="text"
                  value={formName}
                  onChange={(e) => setFormName(e.target.value)}
                  placeholder="Ahmad Rizki Pratama"
                  className="w-full px-4 py-2 bg-slate-50/50 border border-slate-200 rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-blue-500/10 focus:border-blue-500 text-slate-700 placeholder-slate-400 font-medium"
                />
              </div>

              {/* NIS */}
              <div className="space-y-1.5">
                <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wider pl-1">
                  NIS
                </label>
                <input
                  type="text"
                  value={formNis}
                  onChange={(e) => setFormNis(e.target.value)}
                  placeholder="2024001"
                  className="w-full px-4 py-2 bg-slate-50/50 border border-slate-200 rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-blue-500/10 focus:border-blue-500 text-slate-700 placeholder-slate-400 font-medium font-mono"
                />
              </div>

              {/* Kelas */}
              <div className="space-y-1.5">
                <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wider pl-1">
                  Kelas
                </label>
                <select
                  value={formClass}
                  onChange={(e) => setFormClass(e.target.value)}
                  className="w-full px-4 py-2 bg-slate-50/50 border border-slate-200 rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-blue-500/10 focus:border-blue-500 text-slate-700 font-semibold cursor-pointer"
                >
                  {classes.map(c => (
                    <option key={c.id} value={c.name}>{c.name}</option>
                  ))}
                </select>
              </div>

              {/* Jenis Kelamin & Tanggal Lahir in Row */}
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wider pl-1">
                    Jenis Kelamin
                  </label>
                  <select
                    value={formGender}
                    onChange={(e) => setFormGender(e.target.value as 'L' | 'P')}
                    className="w-full px-4 py-2 bg-slate-50/50 border border-slate-200 rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-blue-500/10 focus:border-blue-500 text-slate-700 font-semibold cursor-pointer"
                  >
                    <option value="L">Laki-Laki (L)</option>
                    <option value="P">Perempuan (P)</option>
                  </select>
                </div>
                <div className="space-y-1.5">
                  <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wider pl-1">
                    Tanggal Lahir
                  </label>
                  <input
                    type="date"
                    value={formBirthDate}
                    onChange={(e) => setFormBirthDate(e.target.value)}
                    className="w-full px-4 py-2 bg-slate-50/50 border border-slate-200 rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-blue-500/10 focus:border-blue-500 text-slate-700 font-medium cursor-pointer"
                  />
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
                  Simpan Siswa
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Edit Student Modal */}
      {isEditModalOpen && (
        <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-[24px] border border-slate-100 shadow-2xl w-full max-w-md overflow-hidden animate-in fade-in zoom-in-95 duration-200">
            <div className="px-6 py-5 border-b border-slate-50 flex items-center justify-between">
              <h3 className="text-sm font-bold text-slate-800">Edit Siswa</h3>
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

              {/* Nama Lengkap */}
              <div className="space-y-1.5">
                <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wider pl-1">
                  Nama Lengkap
                </label>
                <input
                  type="text"
                  value={formName}
                  onChange={(e) => setFormName(e.target.value)}
                  placeholder="Ahmad Rizki Pratama"
                  className="w-full px-4 py-2 bg-slate-50/50 border border-slate-200 rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-blue-500/10 focus:border-blue-500 text-slate-700 placeholder-slate-400 font-medium"
                />
              </div>

              {/* NIS */}
              <div className="space-y-1.5">
                <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wider pl-1">
                  NIS
                </label>
                <input
                  type="text"
                  value={formNis}
                  onChange={(e) => setFormNis(e.target.value)}
                  placeholder="2024001"
                  className="w-full px-4 py-2 bg-slate-50/50 border border-slate-200 rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-blue-500/10 focus:border-blue-500 text-slate-700 placeholder-slate-400 font-medium font-mono"
                />
              </div>

              {/* Kelas */}
              <div className="space-y-1.5">
                <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wider pl-1">
                  Kelas
                </label>
                <select
                  value={formClass}
                  onChange={(e) => setFormClass(e.target.value)}
                  className="w-full px-4 py-2 bg-slate-50/50 border border-slate-200 rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-blue-500/10 focus:border-blue-500 text-slate-700 font-semibold cursor-pointer"
                >
                  {classes.map(c => (
                    <option key={c.id} value={c.name}>{c.name}</option>
                  ))}
                </select>
              </div>

              {/* Jenis Kelamin & Tanggal Lahir in Row */}
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wider pl-1">
                    Jenis Kelamin
                  </label>
                  <select
                    value={formGender}
                    onChange={(e) => setFormGender(e.target.value as 'L' | 'P')}
                    className="w-full px-4 py-2 bg-slate-50/50 border border-slate-200 rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-blue-500/10 focus:border-blue-500 text-slate-700 font-semibold cursor-pointer"
                  >
                    <option value="L">Laki-Laki (L)</option>
                    <option value="P">Perempuan (P)</option>
                  </select>
                </div>
                <div className="space-y-1.5">
                  <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wider pl-1">
                    Tanggal Lahir
                  </label>
                  <input
                    type="date"
                    value={formBirthDate}
                    onChange={(e) => setFormBirthDate(e.target.value)}
                    className="w-full px-4 py-2 bg-slate-50/50 border border-slate-200 rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-blue-500/10 focus:border-blue-500 text-slate-700 font-medium cursor-pointer"
                  />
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

      {/* Delete Student Modal */}
      {isDeleteModalOpen && (
        <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-[24px] border border-slate-100 shadow-2xl w-full max-w-sm overflow-hidden animate-in fade-in zoom-in-95 duration-200">
            <div className="px-6 py-5 border-b border-slate-50 flex items-center justify-between bg-red-50/30">
              <h3 className="text-sm font-bold text-red-600">Hapus Siswa</h3>
              <button 
                onClick={() => setIsDeleteModalOpen(false)}
                className="w-7 h-7 rounded-full bg-white hover:bg-slate-100 flex items-center justify-center text-slate-400 hover:text-slate-600 transition-all cursor-pointer border border-slate-100"
              >
                <HugeiconsIcon icon={Cancel01Icon} size={14} />
              </button>
            </div>
            
            <div className="p-6 space-y-4">
              <p className="text-xs text-slate-500 leading-relaxed font-semibold">
                Apakah Anda yakin ingin menghapus data siswa bernama{' '}
                <span className="text-slate-800 font-extrabold">"{activeStudent?.name}"</span>?
                <br />
                Tindakan ini tidak dapat dibatalkan dan semua data pelanggaran milik siswa ini juga akan dihapus.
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
