import { NextResponse } from 'next/server';
import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY!;

async function getUserAndRole(authHeader: string) {
  const supabaseAdmin = createClient(supabaseUrl, supabaseServiceKey);
  const { data: { user }, error } = await supabaseAdmin.auth.getUser(authHeader.replace('Bearer ', ''));
  if (error || !user) return null;
  const { data: profile } = await supabaseAdmin.from('profiles').select('role, family_id').eq('id', user.id).single();
  return { user, role: profile?.role, family_id: profile?.family_id };
}

export async function POST(request: Request) {
  try {
    const authHeader = request.headers.get('authorization');
    if (!authHeader) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    const { user, role, family_id } = await getUserAndRole(authHeader) || {};
    if (!user || !role) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

    if (role !== 'admin' && role !== 'gia_dinh_chia_se') return NextResponse.json({ error: 'Không có quyền' }, { status: 403 });

    const body = await request.json();
    const { name, date_of_birth, gender, phone, email, address, notes, family_id: reqFamilyId } = body;
    if (!name) return NextResponse.json({ error: 'Tên học viên là bắt buộc' }, { status: 400 });

    let targetFamilyId = reqFamilyId;
    if (role === 'gia_dinh_chia_se' && family_id) targetFamilyId = family_id;
    if (!targetFamilyId) return NextResponse.json({ error: 'family_id là bắt buộc' }, { status: 400 });

    const supabaseAdmin = createClient(supabaseUrl, supabaseServiceKey);
    const { data: student, error } = await supabaseAdmin.from('students').insert({ name, family_id: targetFamilyId, date_of_birth, gender, phone, email, address, notes }).select().single();
    if (error) return NextResponse.json({ error: error.message }, { status: 500 });
    return NextResponse.json({ success: true, student });
  } catch (err) {
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}

export async function GET(request: Request) {
  try {
    const authHeader = request.headers.get('authorization');
    if (!authHeader) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    const { user, role, family_id } = await getUserAndRole(authHeader) || {};
    if (!user || !role) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

    const supabaseAdmin = createClient(supabaseUrl, supabaseServiceKey);
    let query = supabaseAdmin.from('students').select('*').eq('is_deleted', false);
    if (role === 'gia_dinh_chia_se' && family_id) query = query.eq('family_id', family_id);

    const { data: students, error } = await query.order('created_at', { ascending: false });
    if (error) return NextResponse.json({ error: error.message }, { status: 500 });
    return NextResponse.json({ success: true, students: students || [] });
  } catch (err) {
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}

export async function PUT(request: Request) {
  try {
    const authHeader = request.headers.get('authorization');
    if (!authHeader) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    const { user, role, family_id } = await getUserAndRole(authHeader) || {};
    if (!user || !role) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    if (role !== 'admin' && role !== 'gia_dinh_chia_se') return NextResponse.json({ error: 'Không có quyền' }, { status: 403 });

    const { searchParams } = new URL(request.url);
    const id = searchParams.get('id');
    if (!id) return NextResponse.json({ error: 'ID là bắt buộc' }, { status: 400 });

    // Ownership check for family members
    if (role === 'gia_dinh_chia_se' && family_id) {
      const supabaseCheck = createClient(supabaseUrl, supabaseServiceKey);
      const { data: student } = await supabaseCheck.from('students').select('family_id').eq('id', id).single();
      if (student?.family_id !== family_id) return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
    }

    const body = await request.json();
    // Filter allowed fields only - prevent family_id injection
    const allowedFields = ['name', 'date_of_birth', 'gender', 'phone', 'email', 'address', 'notes'];
    const updateData: Record<string, any> = {};
    for (const field of allowedFields) {
      if (body[field] !== undefined) updateData[field] = body[field];
    }
    if (Object.keys(updateData).length === 0) return NextResponse.json({ error: 'Không có dữ liệu hợp lệ' }, { status: 400 });
    
    const supabaseAdmin = createClient(supabaseUrl, supabaseServiceKey);
    const { data: student, error } = await supabaseAdmin.from('students').update(updateData).eq('id', id).select().single();
    if (error) return NextResponse.json({ error: 'Cập nhật thất bại' }, { status: 500 });
    return NextResponse.json({ success: true, student });
  } catch (err) {
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}

export async function DELETE(request: Request) {
  try {
    const authHeader = request.headers.get('authorization');
    if (!authHeader) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    const { user, role, family_id } = await getUserAndRole(authHeader) || {};
    if (!user || !role) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    if (role !== 'admin' && role !== 'gia_dinh_chia_se') return NextResponse.json({ error: 'Không có quyền' }, { status: 403 });

    const { searchParams } = new URL(request.url);
    const id = searchParams.get('id');
    if (!id) return NextResponse.json({ error: 'ID là bắt buộc' }, { status: 400 });

    // Ownership check for family members
    if (role === 'gia_dinh_chia_se' && family_id) {
      const supabaseCheck = createClient(supabaseUrl, supabaseServiceKey);
      const { data: student } = await supabaseCheck.from('students').select('family_id').eq('id', id).single();
      if (student?.family_id !== family_id) return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
    }

    const supabaseAdmin = createClient(supabaseUrl, supabaseServiceKey);
    const { error } = await supabaseAdmin.from('students').update({ is_deleted: true }).eq('id', id);
    if (error) return NextResponse.json({ error: error.message }, { status: 500 });
    return NextResponse.json({ success: true });
  } catch (err) {
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}