export interface Student {
  id: string;
  nis: string;
  name: string;
  gender: 'L' | 'P';
  class: string;
  birthDate: string; // YYYY-MM-DD
}

export interface Class {
  id: string;
  name: string;
}

export interface Violation {
  id: string;
  studentId: string;
  studentName: string;
  nis: string;
  class: string;
  type: string;
  severity: 'Ringan' | 'Sedang' | 'Berat';
  points: number;
  date: string; // YYYY-MM-DD
  imageUrl?: string;
  status: 'Aktif' | 'Selesai';
}

export const students: Student[] = [
  { id: 'S01', name: 'Ahmad Rizki Pratama', nis: '2024001', class: 'X RPL 1', gender: 'L', birthDate: '2008-05-15' },
  { id: 'S02', name: 'Siti Nurhaliza', nis: '2024002', class: 'X RPL 1', gender: 'P', birthDate: '2008-08-21' },
  { id: 'S03', name: 'Budi Santoso', nis: '2024003', class: 'X RPL 1', gender: 'L', birthDate: '2009-01-10' },
  { id: 'S04', name: 'Dewi Lestari', nis: '2024004', class: 'X RPL 2', gender: 'P', birthDate: '2008-11-02' },
  { id: 'S05', name: 'Eko Prasetyo', nis: '2024005', class: 'X RPL 2', gender: 'L', birthDate: '2008-03-30' },
  { id: 'S06', name: 'Fitri Handayani', nis: '2024006', class: 'X RPL 2', gender: 'P', birthDate: '2009-02-14' },
  { id: 'S07', name: 'Galih Saputra', nis: '2023001', class: 'XI RPL 1', gender: 'L', birthDate: '2007-07-19' },
  { id: 'S08', name: 'Hana Salsabila', nis: '2023002', class: 'XI RPL 1', gender: 'P', birthDate: '2007-09-25' },
  { id: 'S09', name: 'Irfan Maulana', nis: '2023003', class: 'XI RPL 1', gender: 'L', birthDate: '2007-12-05' },
  { id: 'S10', name: 'Jihan Aulia', nis: '2023004', class: 'XI RPL 2', gender: 'P', birthDate: '2007-04-18' },
  { id: 'S11', name: 'Krisna Aditya', nis: '2023005', class: 'XI RPL 2', gender: 'L', birthDate: '2007-05-15' },
  { id: 'S12', name: 'Miko Ardiansyah', nis: '2022001', class: 'XII RPL 1', gender: 'L', birthDate: '2006-04-07' },
  { id: 'S13', name: 'Oscar Firmansyah', nis: '2022002', class: 'XII RPL 1', gender: 'L', birthDate: '2006-03-10' },
  { id: 'S14', name: 'Rafi Hidayat', nis: '2022005', class: 'XII RPL 2', gender: 'L', birthDate: '2006-03-25' },
  { id: 'S15', name: 'Lani Marlina', nis: '2023006', class: 'XI RPL 2', gender: 'P', birthDate: '2007-08-19' },
  { id: 'S16', name: 'Muhammad Rizky', nis: '2022006', class: 'XII RPL 1', gender: 'L', birthDate: '2006-02-14' },
  { id: 'S17', name: 'Naufal Abdi', nis: '2022007', class: 'XII RPL 1', gender: 'L', birthDate: '2006-05-22' },
  { id: 'S18', name: 'Olivia Clarissa', nis: '2022008', class: 'XII RPL 1', gender: 'P', birthDate: '2006-09-09' }
];

export const classes: Class[] = [
  { id: 'C01', name: 'X RPL 1' },
  { id: 'C02', name: 'X RPL 2' },
  { id: 'C03', name: 'XI RPL 1' },
  { id: 'C04', name: 'XI RPL 2' },
  { id: 'C05', name: 'XII RPL 1' },
  { id: 'C06', name: 'XII RPL 2' }
];

export const violations: Violation[] = [
  { id: 'V01', studentId: 'S03', studentName: 'Budi Santoso', nis: '2024003', class: 'X RPL 1', type: 'Tidak Mengerjakan Tugas', severity: 'Ringan', points: 5, date: '2026-07-08', status: 'Aktif' },
  { id: 'V02', studentId: 'S01', studentName: 'Ahmad Rizki Pratama', nis: '2024001', class: 'X RPL 1', type: 'Terlambat Masuk Kelas', severity: 'Ringan', points: 10, date: '2026-07-05', status: 'Aktif' },
  { id: 'V03', studentId: 'S07', studentName: 'Galih Saputra', nis: '2023001', class: 'XI RPL 1', type: 'Membolos', severity: 'Sedang', points: 25, date: '2026-06-18', status: 'Aktif' },
  { id: 'V04', studentId: 'S05', studentName: 'Eko Prasetyo', nis: '2024005', class: 'X RPL 2', type: 'Seragam Tidak Lengkap', severity: 'Ringan', points: 5, date: '2026-06-12', status: 'Selesai' },
  { id: 'V05', studentId: 'S11', studentName: 'Krisna Aditya', nis: '2023005', class: 'XI RPL 2', type: 'Menggunakan HP saat Pelajaran', severity: 'Sedang', points: 15, date: '2026-05-15', status: 'Selesai' },
  { id: 'V06', studentId: 'S09', studentName: 'Irfan Maulana', nis: '2023003', class: 'XI RPL 1', type: 'Terlambat Masuk Kelas', severity: 'Ringan', points: 10, date: '2026-05-03', status: 'Selesai' },
  { id: 'V07', studentId: 'S02', studentName: 'Siti Nurhaliza', nis: '2024002', class: 'X RPL 1', type: 'Terlambat Masuk Kelas', severity: 'Ringan', points: 10, date: '2026-04-21', status: 'Selesai' },
  { id: 'V08', studentId: 'S12', studentName: 'Miko Ardiansyah', nis: '2022001', class: 'XII RPL 1', type: 'Merokok', severity: 'Berat', points: 50, date: '2026-04-07', status: 'Selesai' },
  { id: 'V09', studentId: 'S14', studentName: 'Rafi Hidayat', nis: '2022005', class: 'XII RPL 2', type: 'Tidak Mengerjakan Tugas', severity: 'Ringan', points: 5, date: '2026-03-25', status: 'Selesai' },
  { id: 'V10', studentId: 'S13', studentName: 'Oscar Firmansyah', nis: '2022002', class: 'XII RPL 1', type: 'Berkelahi', severity: 'Berat', points: 75, date: '2026-03-10', status: 'Selesai' },
  { id: 'V11', studentId: 'S01', studentName: 'Ahmad Rizki Pratama', nis: '2024001', class: 'X RPL 1', type: 'Seragam Tidak Lengkap', severity: 'Ringan', points: 5, date: '2026-02-28', status: 'Selesai' },
  { id: 'V12', studentId: 'S03', studentName: 'Budi Santoso', nis: '2024003', class: 'X RPL 1', type: 'Terlambat Masuk Kelas', severity: 'Ringan', points: 10, date: '2026-02-15', status: 'Selesai' }
];
