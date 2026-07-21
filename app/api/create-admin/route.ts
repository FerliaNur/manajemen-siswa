import { NextResponse } from 'next/server';
import { supabaseAdmin, isSupabaseConfigured } from '@/lib/supabaseClient';

export async function POST() {
  if (!isSupabaseConfigured()) {
    return NextResponse.json(
      { error: 'Supabase belum dikonfigurasi. Isi .env terlebih dahulu.' },
      { status: 503 }
    );
  }

  if (!process.env.SUPABASE_SERVICE_ROLE_KEY || 
      process.env.SUPABASE_SERVICE_ROLE_KEY === 'your-service-role-key-here') {
    return NextResponse.json(
      { error: 'SUPABASE_SERVICE_ROLE_KEY belum diisi di .env.' },
      { status: 503 }
    );
  }

  const adminEmail = 'admin@smkn2malang.sch.id';
  const adminPassword = 'Admin@SMKN2';
  const adminName = 'Admin Sekolah';

  try {
    // Check if admin already exists
    const { data: existingUsers } = await supabaseAdmin.auth.admin.listUsers();
    const alreadyExists = existingUsers?.users?.some(u => u.email === adminEmail);

    if (alreadyExists) {
      return NextResponse.json(
        { message: 'Admin sudah ada.', email: adminEmail },
        { status: 200 }
      );
    }

    // Create admin user via Supabase Auth Admin API
    const { data, error } = await supabaseAdmin.auth.admin.createUser({
      email: adminEmail,
      password: adminPassword,
      email_confirm: true,         // skip email verification
      user_metadata: { name: adminName, role: 'admin' },
    });

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 400 });
    }

    return NextResponse.json({
      message: 'Admin berhasil dibuat!',
      email: adminEmail,
      password: adminPassword,
      userId: data.user?.id,
    });
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : 'Unknown error';
    return NextResponse.json({ error: message }, { status: 500 });
  }
}

// Also allow GET for easy browser testing
export async function GET() {
  return POST();
}
