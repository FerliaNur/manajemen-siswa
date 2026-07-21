-- ============================================================
-- DATABASE SCHEMA: SMKN 2 MALANG MANAJEMEN SISWA
-- Jalankan seluruh script ini di Supabase SQL Editor
-- ============================================================

-- ============================================================
-- 1. TABLE: kelas (Update existing / Create)
-- ============================================================
CREATE TABLE IF NOT EXISTS public.kelas (
    id TEXT PRIMARY KEY,
    name TEXT NOT NULL UNIQUE,
    created_at TIMESTAMPTZ DEFAULT NOW()
);
-- Tambah kolom jika belum ada (untuk update tabel lama)
ALTER TABLE public.kelas ADD COLUMN IF NOT EXISTS name TEXT;

-- ============================================================
-- 2. TABLE: siswa
-- ============================================================
CREATE TABLE IF NOT EXISTS public.siswa (
    id TEXT PRIMARY KEY,
    nis TEXT NOT NULL UNIQUE,
    name TEXT NOT NULL,
    gender TEXT CHECK (gender IN ('L', 'P')),
    class TEXT,
    birth_date DATE,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- ============================================================
-- 3. TABLE: pelanggaran
-- ============================================================
CREATE TABLE IF NOT EXISTS public.pelanggaran (
    id TEXT PRIMARY KEY,
    student_id TEXT REFERENCES public.siswa(id) ON DELETE CASCADE,
    student_name TEXT NOT NULL,
    nis TEXT NOT NULL,
    class TEXT NOT NULL,
    type TEXT NOT NULL,
    severity TEXT CHECK (severity IN ('Ringan', 'Sedang', 'Berat')),
    points INTEGER DEFAULT 0,
    date DATE NOT NULL,
    image_url TEXT,
    status TEXT CHECK (status IN ('Aktif', 'Selesai')) DEFAULT 'Aktif',
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- ============================================================
-- 4. TABLE: users (profil tambahan, terpisah dari auth.users)
-- ============================================================
CREATE TABLE IF NOT EXISTS public.users (
    id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
    name TEXT NOT NULL,
    email TEXT UNIQUE NOT NULL,
    role TEXT DEFAULT 'admin',
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- ============================================================
-- AKTIFKAN ROW LEVEL SECURITY
-- ============================================================
ALTER TABLE public.kelas ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.siswa ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.pelanggaran ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.users ENABLE ROW LEVEL SECURITY;

-- ============================================================
-- HAPUS POLICY LAMA (clean reset)
-- ============================================================
DROP POLICY IF EXISTS "kelas_select" ON public.kelas;
DROP POLICY IF EXISTS "kelas_insert" ON public.kelas;
DROP POLICY IF EXISTS "kelas_update" ON public.kelas;
DROP POLICY IF EXISTS "kelas_delete" ON public.kelas;

DROP POLICY IF EXISTS "siswa_select" ON public.siswa;
DROP POLICY IF EXISTS "siswa_insert" ON public.siswa;
DROP POLICY IF EXISTS "siswa_update" ON public.siswa;
DROP POLICY IF EXISTS "siswa_delete" ON public.siswa;

DROP POLICY IF EXISTS "pelanggaran_select" ON public.pelanggaran;
DROP POLICY IF EXISTS "pelanggaran_insert" ON public.pelanggaran;
DROP POLICY IF EXISTS "pelanggaran_update" ON public.pelanggaran;
DROP POLICY IF EXISTS "pelanggaran_delete" ON public.pelanggaran;

DROP POLICY IF EXISTS "users_select" ON public.users;
DROP POLICY IF EXISTS "users_insert" ON public.users;
DROP POLICY IF EXISTS "users_update" ON public.users;
DROP POLICY IF EXISTS "users_delete" ON public.users;

-- ============================================================
-- TABLE: kelas — POLICIES
-- SELECT: siapa saja boleh baca (anon + auth)
-- INSERT/UPDATE/DELETE: hanya user yang sudah login (auth.uid() IS NOT NULL)
-- ============================================================
CREATE POLICY "kelas_select"
    ON public.kelas FOR SELECT
    TO anon, authenticated
    USING (true);

CREATE POLICY "kelas_insert"
    ON public.kelas FOR INSERT
    TO authenticated
    WITH CHECK (auth.uid() IS NOT NULL);

CREATE POLICY "kelas_update"
    ON public.kelas FOR UPDATE
    TO authenticated
    USING (auth.uid() IS NOT NULL)
    WITH CHECK (auth.uid() IS NOT NULL);

CREATE POLICY "kelas_delete"
    ON public.kelas FOR DELETE
    TO authenticated
    USING (auth.uid() IS NOT NULL);

-- ============================================================
-- TABLE: siswa — POLICIES
-- ============================================================
CREATE POLICY "siswa_select"
    ON public.siswa FOR SELECT
    TO anon, authenticated
    USING (true);

CREATE POLICY "siswa_insert"
    ON public.siswa FOR INSERT
    TO authenticated
    WITH CHECK (auth.uid() IS NOT NULL);

CREATE POLICY "siswa_update"
    ON public.siswa FOR UPDATE
    TO authenticated
    USING (auth.uid() IS NOT NULL)
    WITH CHECK (auth.uid() IS NOT NULL);

CREATE POLICY "siswa_delete"
    ON public.siswa FOR DELETE
    TO authenticated
    USING (auth.uid() IS NOT NULL);

-- ============================================================
-- TABLE: pelanggaran — POLICIES
-- ============================================================
CREATE POLICY "pelanggaran_select"
    ON public.pelanggaran FOR SELECT
    TO anon, authenticated
    USING (true);

CREATE POLICY "pelanggaran_insert"
    ON public.pelanggaran FOR INSERT
    TO authenticated
    WITH CHECK (auth.uid() IS NOT NULL);

CREATE POLICY "pelanggaran_update"
    ON public.pelanggaran FOR UPDATE
    TO authenticated
    USING (auth.uid() IS NOT NULL)
    WITH CHECK (auth.uid() IS NOT NULL);

CREATE POLICY "pelanggaran_delete"
    ON public.pelanggaran FOR DELETE
    TO authenticated
    USING (auth.uid() IS NOT NULL);

-- ============================================================
-- TABLE: users (profil) — POLICIES
-- SELECT: siapa saja boleh baca
-- INSERT: hanya user milik sendiri (id = auth.uid())
-- UPDATE/DELETE: hanya pemilik data
-- ============================================================
CREATE POLICY "users_select"
    ON public.users FOR SELECT
    TO anon, authenticated
    USING (true);

CREATE POLICY "users_insert"
    ON public.users FOR INSERT
    TO authenticated
    WITH CHECK (auth.uid() = id);

CREATE POLICY "users_update"
    ON public.users FOR UPDATE
    TO authenticated
    USING (auth.uid() = id)
    WITH CHECK (auth.uid() = id);

CREATE POLICY "users_delete"
    ON public.users FOR DELETE
    TO authenticated
    USING (auth.uid() = id);

-- ============================================================
-- GRANT PERMISSIONS
-- ============================================================
GRANT USAGE ON SCHEMA public TO anon;
GRANT USAGE ON SCHEMA public TO authenticated;

GRANT SELECT ON public.kelas TO anon;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.kelas TO authenticated;

GRANT SELECT ON public.siswa TO anon;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.siswa TO authenticated;

GRANT SELECT ON public.pelanggaran TO anon;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.pelanggaran TO authenticated;

GRANT SELECT ON public.users TO anon;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.users TO authenticated;

-- ============================================================
-- TRIGGER: Otomatis buat profil di tabel users saat user baru daftar
-- ============================================================
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO public.users (id, name, email, role)
  VALUES (
    NEW.id,
    COALESCE(NEW.raw_user_meta_data->>'name', split_part(NEW.email, '@', 1)),
    NEW.email,
    COALESCE(NEW.raw_user_meta_data->>'role', 'admin')
  )
  ON CONFLICT (id) DO NOTHING;
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();

-- ============================================================
-- SEED DATA: Kelas
-- ============================================================
INSERT INTO public.kelas (id, name) VALUES
  ('C01', 'X RPL 1'),
  ('C02', 'X RPL 2'),
  ('C03', 'XI RPL 1'),
  ('C04', 'XI RPL 2'),
  ('C05', 'XII RPL 1'),
  ('C06', 'XII RPL 2')
ON CONFLICT (name) DO NOTHING;

-- ============================================================
-- SEED DATA: Siswa
-- ============================================================
INSERT INTO public.siswa (id, nis, name, gender, class, birth_date) VALUES
  ('S01', '2024001', 'Ahmad Rizki Pratama', 'L', 'X RPL 1', '2008-05-15'),
  ('S02', '2024002', 'Siti Nurhaliza', 'P', 'X RPL 1', '2008-08-21'),
  ('S03', '2024003', 'Budi Santoso', 'L', 'X RPL 1', '2009-01-10'),
  ('S04', '2024004', 'Dewi Lestari', 'P', 'X RPL 2', '2008-11-02'),
  ('S05', '2024005', 'Eko Prasetyo', 'L', 'X RPL 2', '2008-03-30'),
  ('S06', '2024006', 'Fitri Handayani', 'P', 'X RPL 2', '2009-02-14'),
  ('S07', '2023001', 'Galih Saputra', 'L', 'XI RPL 1', '2007-07-19'),
  ('S08', '2023002', 'Hana Salsabila', 'P', 'XI RPL 1', '2007-09-25'),
  ('S09', '2023003', 'Irfan Maulana', 'L', 'XI RPL 1', '2007-12-05'),
  ('S10', '2023004', 'Jihan Aulia', 'P', 'XI RPL 2', '2007-04-18'),
  ('S11', '2023005', 'Krisna Aditya', 'L', 'XI RPL 2', '2007-05-15'),
  ('S12', '2022001', 'Miko Ardiansyah', 'L', 'XII RPL 1', '2006-04-07'),
  ('S13', '2022002', 'Oscar Firmansyah', 'L', 'XII RPL 1', '2006-03-10'),
  ('S14', '2022005', 'Rafi Hidayat', 'L', 'XII RPL 2', '2006-03-25'),
  ('S15', '2023006', 'Lani Marlina', 'P', 'XI RPL 2', '2007-08-19'),
  ('S16', '2022006', 'Muhammad Rizky', 'L', 'XII RPL 1', '2006-02-14'),
  ('S17', '2022007', 'Naufal Abdi', 'L', 'XII RPL 1', '2006-05-22'),
  ('S18', '2022008', 'Olivia Clarissa', 'P', 'XII RPL 1', '2006-09-09')
ON CONFLICT (nis) DO NOTHING;

-- ============================================================
-- SEED DATA: Pelanggaran
-- ============================================================
INSERT INTO public.pelanggaran (id, student_id, student_name, nis, class, type, severity, points, date, status) VALUES
  ('V01', 'S03', 'Budi Santoso', '2024003', 'X RPL 1', 'Tidak Mengerjakan Tugas', 'Ringan', 5, '2026-07-08', 'Aktif'),
  ('V02', 'S01', 'Ahmad Rizki Pratama', '2024001', 'X RPL 1', 'Terlambat Masuk Kelas', 'Ringan', 10, '2026-07-05', 'Aktif'),
  ('V03', 'S07', 'Galih Saputra', '2023001', 'XI RPL 1', 'Membolos', 'Sedang', 25, '2026-06-18', 'Aktif'),
  ('V04', 'S05', 'Eko Prasetyo', '2024005', 'X RPL 2', 'Seragam Tidak Lengkap', 'Ringan', 5, '2026-06-12', 'Selesai'),
  ('V05', 'S11', 'Krisna Aditya', '2023005', 'XI RPL 2', 'Menggunakan HP saat Pelajaran', 'Sedang', 15, '2026-05-15', 'Selesai'),
  ('V06', 'S09', 'Irfan Maulana', '2023003', 'XI RPL 1', 'Terlambat Masuk Kelas', 'Ringan', 10, '2026-05-03', 'Selesai'),
  ('V07', 'S02', 'Siti Nurhaliza', '2024002', 'X RPL 1', 'Terlambat Masuk Kelas', 'Ringan', 10, '2026-04-21', 'Selesai'),
  ('V08', 'S12', 'Miko Ardiansyah', '2022001', 'XII RPL 1', 'Merokok', 'Berat', 50, '2026-04-07', 'Selesai'),
  ('V09', 'S14', 'Rafi Hidayat', '2022005', 'XII RPL 2', 'Tidak Mengerjakan Tugas', 'Ringan', 5, '2026-03-25', 'Selesai'),
  ('V10', 'S13', 'Oscar Firmansyah', '2022002', 'XII RPL 1', 'Berkelahi', 'Berat', 75, '2026-03-10', 'Selesai'),
  ('V11', 'S01', 'Ahmad Rizki Pratama', '2024001', 'X RPL 1', 'Seragam Tidak Lengkap', 'Ringan', 5, '2026-02-28', 'Selesai'),
  ('V12', 'S03', 'Budi Santoso', '2024003', 'X RPL 1', 'Terlambat Masuk Kelas', 'Ringan', 10, '2026-02-15', 'Selesai')
ON CONFLICT (id) DO NOTHING;
