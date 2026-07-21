'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';
import { 
  Student, 
  Class, 
  Violation, 
  students as initialStudents, 
  classes as initialClasses, 
  violations as initialViolations 
} from '@/lib/mockData';
import { supabase, isSupabaseConfigured } from '@/lib/supabaseClient';

interface User {
  name: string;
  email: string;
}

interface AppContextType {
  students: Student[];
  classes: Class[];
  violations: Violation[];
  currentUser: User | null;
  loading: boolean;
  
  // Auth actions
  loginUser: (email: string, password: string) => Promise<{ success: boolean; error?: string }>;
  registerUser: (name: string, email: string, password: string) => Promise<{ success: boolean; error?: string }>;
  logoutUser: () => Promise<void>;
  
  // Student CRUD
  addStudent: (student: Omit<Student, 'id'>) => void;
  updateStudent: (id: string, student: Partial<Student>) => void;
  deleteStudent: (id: string) => void;
  
  // Class CRUD
  addClass: (name: string) => void;
  updateClass: (id: string, name: string) => void;
  deleteClass: (id: string) => void;
  
  // Violation CRUD
  addViolation: (violation: Omit<Violation, 'id'>) => void;
  updateViolation: (id: string, violation: Partial<Violation>) => void;
  deleteViolation: (id: string) => void;
  toggleViolationStatus: (id: string) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export function AppContextProvider({ children }: { children: React.ReactNode }) {
  const [students, setStudents] = useState<Student[]>([]);
  const [classes, setClasses] = useState<Class[]>([]);
  const [violations, setViolations] = useState<Violation[]>([]);
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  // ─── Auth State Listener ────────────────────────────────────────────────────
  useEffect(() => {
    if (!isSupabaseConfigured()) {
      // Fallback: load from localStorage
      const stored = localStorage.getItem('ms_current_user');
      setCurrentUser(stored ? JSON.parse(stored) : null);
      loadLocalData();
      setLoading(false);
      return;
    }

    // Listen to Supabase auth state changes
    const { data: { subscription } } = supabase.auth.onAuthStateChange(async (event, session) => {
      if (session?.user) {
        const name = session.user.user_metadata?.name || session.user.email?.split('@')[0] || 'Admin';
        setCurrentUser({ name, email: session.user.email! });
        await loadRemoteData();
      } else {
        setCurrentUser(null);
      }
      setLoading(false);
    });

    // Get initial session
    supabase.auth.getSession().then(async ({ data: { session } }) => {
      if (session?.user) {
        const name = session.user.user_metadata?.name || session.user.email?.split('@')[0] || 'Admin';
        setCurrentUser({ name, email: session.user.email! });
        await loadRemoteData();
      } else {
        setCurrentUser(null);
        loadLocalData();
      }
      setLoading(false);
    });

    return () => subscription.unsubscribe();
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // ─── Data Loaders ───────────────────────────────────────────────────────────
  async function loadRemoteData() {
    try {
      const [{ data: dbClasses }, { data: dbStudents }, { data: dbViolations }] = await Promise.all([
        supabase.from('kelas').select('*'),
        supabase.from('siswa').select('*'),
        supabase.from('pelanggaran').select('*'),
      ]);

      setClasses(
        dbClasses && dbClasses.length > 0
          ? dbClasses.map(c => ({ id: c.id, name: c.name }))
          : initialClasses
      );

      setStudents(
        dbStudents && dbStudents.length > 0
          ? dbStudents.map(s => ({
              id: s.id,
              nis: s.nis,
              name: s.name,
              gender: s.gender as 'L' | 'P',
              class: s.class,
              birthDate: s.birth_date,
            }))
          : initialStudents
      );

      setViolations(
        dbViolations && dbViolations.length > 0
          ? dbViolations.map(v => ({
              id: v.id,
              studentId: v.student_id,
              studentName: v.student_name,
              nis: v.nis,
              class: v.class,
              type: v.type,
              severity: v.severity as 'Ringan' | 'Sedang' | 'Berat',
              points: v.points,
              date: v.date,
              imageUrl: v.image_url,
              status: v.status as 'Aktif' | 'Selesai',
            }))
          : initialViolations
      );
    } catch (err) {
      console.error('Remote fetch error, using local fallback:', err);
      loadLocalData();
    }
  }

  function loadLocalData() {
    const storedStudents = localStorage.getItem('ms_students');
    const storedClasses = localStorage.getItem('ms_classes');
    const storedViolations = localStorage.getItem('ms_violations');
    setStudents(storedStudents ? JSON.parse(storedStudents) : initialStudents);
    setClasses(storedClasses ? JSON.parse(storedClasses) : initialClasses);
    setViolations(storedViolations ? JSON.parse(storedViolations) : initialViolations);
  }

  // ─── Local State Helpers ────────────────────────────────────────────────────
  const saveStudents = (next: Student[]) => {
    setStudents(next);
    localStorage.setItem('ms_students', JSON.stringify(next));
  };

  const saveClasses = (next: Class[]) => {
    setClasses(next);
    localStorage.setItem('ms_classes', JSON.stringify(next));
  };

  const saveViolations = (next: Violation[]) => {
    setViolations(next);
    localStorage.setItem('ms_violations', JSON.stringify(next));
  };

  // ─── Auth Actions ───────────────────────────────────────────────────────────
  const loginUser = async (email: string, password: string): Promise<{ success: boolean; error?: string }> => {
    if (!isSupabaseConfigured()) {
      // Fallback: hardcoded admin
      if (email === 'admin@smkn2malang.sch.id' && password === 'Admin@SMKN2') {
        const user = { name: 'Admin Sekolah', email };
        setCurrentUser(user);
        localStorage.setItem('ms_current_user', JSON.stringify(user));
        return { success: true };
      }
      return { success: false, error: 'Email atau password salah.' };
    }

    const { error } = await supabase.auth.signInWithPassword({ email, password });
    if (error) {
      if (error.message.includes('Invalid login credentials')) {
        return { success: false, error: 'Email atau password salah.' };
      }
      if (error.message.includes('Email not confirmed')) {
        return { success: false, error: 'Email belum diverifikasi. Cek inbox Anda.' };
      }
      return { success: false, error: error.message };
    }
    return { success: true };
  };

  const registerUser = async (name: string, email: string, password: string): Promise<{ success: boolean; error?: string }> => {
    if (!isSupabaseConfigured()) {
      return { success: false, error: 'Supabase belum dikonfigurasi. Hubungi administrator.' };
    }

    const { error } = await supabase.auth.signUp({
      email,
      password,
      options: { data: { name } },
    });

    if (error) {
      if (error.message.includes('already registered')) {
        return { success: false, error: 'Email sudah terdaftar.' };
      }
      return { success: false, error: error.message };
    }
    return { success: true };
  };

  const logoutUser = async () => {
    if (isSupabaseConfigured()) {
      await supabase.auth.signOut();
    } else {
      setCurrentUser(null);
      localStorage.removeItem('ms_current_user');
    }
  };

  // ─── Student CRUD ───────────────────────────────────────────────────────────
  const addStudent = (student: Omit<Student, 'id'>) => {
    const newId = 'S' + String(students.length + 1).padStart(2, '0');
    const newStudent: Student = { id: newId, ...student };
    saveStudents([...students, newStudent]);

    if (isSupabaseConfigured()) {
      supabase.from('siswa').insert([{
        id: newId, nis: student.nis, name: student.name,
        gender: student.gender, class: student.class, birth_date: student.birthDate,
      }]).then();
    }
  };

  const updateStudent = (id: string, updatedFields: Partial<Student>) => {
    const updatedStudents = students.map(s => s.id === id ? { ...s, ...updatedFields } : s);
    saveStudents(updatedStudents);

    // Cascade to violations
    const updatedStudent = updatedStudents.find(s => s.id === id);
    if (updatedStudent) {
      const updatedViolations = violations.map(v =>
        v.studentId === id
          ? { ...v, studentName: updatedStudent.name, nis: updatedStudent.nis, class: updatedStudent.class }
          : v
      );
      saveViolations(updatedViolations);
    }

    if (isSupabaseConfigured()) {
      const payload: Record<string, unknown> = {};
      if (updatedFields.name !== undefined) payload.name = updatedFields.name;
      if (updatedFields.nis !== undefined) payload.nis = updatedFields.nis;
      if (updatedFields.class !== undefined) payload.class = updatedFields.class;
      if (updatedFields.gender !== undefined) payload.gender = updatedFields.gender;
      if (updatedFields.birthDate !== undefined) payload.birth_date = updatedFields.birthDate;
      supabase.from('siswa').update(payload).eq('id', id).then();
    }
  };

  const deleteStudent = (id: string) => {
    saveStudents(students.filter(s => s.id !== id));
    saveViolations(violations.filter(v => v.studentId !== id));
    if (isSupabaseConfigured()) {
      supabase.from('siswa').delete().eq('id', id).then();
    }
  };

  // ─── Class CRUD ─────────────────────────────────────────────────────────────
  const addClass = (name: string) => {
    const newId = 'C' + String(classes.length + 1).padStart(2, '0');
    saveClasses([...classes, { id: newId, name }]);
    if (isSupabaseConfigured()) {
      supabase.from('kelas').insert([{ id: newId, name }]).then();
    }
  };

  const updateClass = (id: string, name: string) => {
    const oldClass = classes.find(c => c.id === id);
    saveClasses(classes.map(c => c.id === id ? { ...c, name } : c));

    if (oldClass) {
      saveStudents(students.map(s => s.class === oldClass.name ? { ...s, class: name } : s));
      saveViolations(violations.map(v => v.class === oldClass.name ? { ...v, class: name } : v));
    }
    if (isSupabaseConfigured()) {
      supabase.from('kelas').update({ name }).eq('id', id).then();
    }
  };

  const deleteClass = (id: string) => {
    const target = classes.find(c => c.id === id);
    saveClasses(classes.filter(c => c.id !== id));
    if (target) {
      saveStudents(students.filter(s => s.class !== target.name));
      saveViolations(violations.filter(v => v.class !== target.name));
    }
    if (isSupabaseConfigured()) {
      supabase.from('kelas').delete().eq('id', id).then();
    }
  };

  // ─── Violation CRUD ─────────────────────────────────────────────────────────
  const addViolation = (violation: Omit<Violation, 'id'>) => {
    const newId = 'V' + String(violations.length + 1).padStart(2, '0');
    const newViolation: Violation = { id: newId, ...violation };
    saveViolations([newViolation, ...violations]);

    if (isSupabaseConfigured()) {
      supabase.from('pelanggaran').insert([{
        id: newId, student_id: violation.studentId, student_name: violation.studentName,
        nis: violation.nis, class: violation.class, type: violation.type,
        severity: violation.severity, points: violation.points, date: violation.date,
        image_url: violation.imageUrl, status: violation.status,
      }]).then();
    }
  };

  const updateViolation = (id: string, updatedFields: Partial<Violation>) => {
    saveViolations(violations.map(v => v.id === id ? { ...v, ...updatedFields } : v));

    if (isSupabaseConfigured()) {
      const payload: Record<string, unknown> = {};
      if (updatedFields.type !== undefined) payload.type = updatedFields.type;
      if (updatedFields.severity !== undefined) payload.severity = updatedFields.severity;
      if (updatedFields.points !== undefined) payload.points = updatedFields.points;
      if (updatedFields.date !== undefined) payload.date = updatedFields.date;
      if (updatedFields.status !== undefined) payload.status = updatedFields.status;
      supabase.from('pelanggaran').update(payload).eq('id', id).then();
    }
  };

  const deleteViolation = (id: string) => {
    saveViolations(violations.filter(v => v.id !== id));
    if (isSupabaseConfigured()) {
      supabase.from('pelanggaran').delete().eq('id', id).then();
    }
  };

  const toggleViolationStatus = (id: string) => {
    const updated = violations.map(v => {
      if (v.id !== id) return v;
      const nextStatus = (v.status === 'Aktif' ? 'Selesai' : 'Aktif') as 'Aktif' | 'Selesai';
      if (isSupabaseConfigured()) {
        supabase.from('pelanggaran').update({ status: nextStatus }).eq('id', id).then();
      }
      return { ...v, status: nextStatus };
    });
    saveViolations(updated);
  };

  return (
    <AppContext.Provider value={{
      students, classes, violations, currentUser, loading,
      loginUser, registerUser, logoutUser,
      addStudent, updateStudent, deleteStudent,
      addClass, updateClass, deleteClass,
      addViolation, updateViolation, deleteViolation, toggleViolationStatus,
    }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useApp must be used within an AppContextProvider');
  }
  return context;
}
