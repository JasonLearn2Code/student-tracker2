import { NextResponse } from 'next/server';
import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY!;

async function getUserInfo(authHeader: string) {
  const supabaseAdmin = createClient(supabaseUrl, supabaseServiceKey);
  const { data: { user } } = await supabaseAdmin.auth.getUser(authHeader.replace('Bearer ', ''));
  if (!user) return null;
  const { data: profile } = await supabaseAdmin.from('profiles').select('role, family_id').eq('id', user.id).single();
  return { user, role: profile?.role, family_id: profile?.family_id };
}

export async function GET(request: Request) {
  try {
    const authHeader = request.headers.get('authorization');
    if (!authHeader) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    const { role, family_id } = await getUserInfo(authHeader) || {};
    if (!role) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

    const supabaseAdmin = createClient(supabaseUrl, supabaseServiceKey);
    const { searchParams } = new URL(request.url);
    const type = searchParams.get('type');

    if (type === 'programs') {
      let query = supabaseAdmin.from('programs').select('*').eq('is_deleted', false);
      if (role === 'gia_dinh_chia_se' && family_id) query = query.eq('family_id', family_id);
      const { data } = await query.order('created_at', { ascending: false });
      return NextResponse.json({ success: true, programs: data || [] });
    }
    
    if (type === 'groups') {
      let query = supabaseAdmin.from('groups').select('*').eq('is_deleted', false);
      if (role === 'gia_dinh_chia_se' && family_id) query = query.eq('family_id', family_id);
      const { data } = await query.order('created_at', { ascending: false });
      return NextResponse.json({ success: true, groups: data || [] });
    }

    if (type === 'topics') {
      const programId = searchParams.get('program_id');
      const { data } = await supabaseAdmin.from('topics').select('*').eq('program_id', programId).eq('is_deleted', false).order('order_index');
      return NextResponse.json({ success: true, topics: data || [] });
    }

    if (type === 'student_groups') {
      const { data } = await supabaseAdmin.from('student_groups').select('*, student:students(name), group:groups(name)');
      return NextResponse.json({ success: true, student_groups: data || [] });
    }

    return NextResponse.json({ error: 'Invalid type' }, { status: 400 });
  } catch (err) {
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const authHeader = request.headers.get('authorization');
    if (!authHeader) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    const { role, family_id } = await getUserInfo(authHeader) || {};
    if (!role || (role !== 'admin' && role !== 'gia_dinh_chia_se')) return NextResponse.json({ error: 'Không có quyền' }, { status: 403 });

    const body = await request.json();
    const supabaseAdmin = createClient(supabaseUrl, supabaseServiceKey);
    const { type, ...data } = body;

    if (type === 'program') {
      if (!data.name) return NextResponse.json({ error: 'Tên chương trình là bắt buộc' }, { status: 400 });
      let targetFamilyId = data.family_id;
      if (role === 'gia_dinh_chia_se' && family_id) targetFamilyId = family_id;
      const { data: program, error } = await supabaseAdmin.from('programs').insert({ name: data.name, description: data.description, family_id: targetFamilyId }).select().single();
      if (error) return NextResponse.json({ error: error.message }, { status: 500 });
      return NextResponse.json({ success: true, program });
    }

    if (type === 'topic') {
      if (!data.program_id || !data.title) return NextResponse.json({ error: 'Thiếu thông tin' }, { status: 400 });
      const { data: topic, error } = await supabaseAdmin.from('topics').insert({ program_id: data.program_id, title: data.title, description: data.description, order_index: data.order_index || 0 }).select().single();
      if (error) return NextResponse.json({ error: error.message }, { status: 500 });
      return NextResponse.json({ success: true, topic });
    }

    if (type === 'group') {
      if (!data.name) return NextResponse.json({ error: 'Tên nhóm là bắt buộc' }, { status: 400 });
      let targetFamilyId = data.family_id;
      if (role === 'gia_dinh_chia_se' && family_id) targetFamilyId = family_id;
      const { data: group, error } = await supabaseAdmin.from('groups').insert({ name: data.name, description: data.description, family_id: targetFamilyId }).select().single();
      if (error) return NextResponse.json({ error: error.message }, { status: 500 });
      return NextResponse.json({ success: true, group });
    }

    if (type === 'assign') {
      if (!data.student_id || !data.group_id) return NextResponse.json({ error: 'Thiếu thông tin' }, { status: 400 });
      const { data: assignment, error } = await supabaseAdmin.from('student_groups').upsert({ student_id: data.student_id, group_id: data.group_id }, { onConflict: 'student_id,group_id' }).select().single();
      if (error) return NextResponse.json({ error: error.message }, { status: 500 });
      return NextResponse.json({ success: true, assignment });
    }

    return NextResponse.json({ error: 'Invalid type' }, { status: 400 });
  } catch (err) {
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}

export async function DELETE(request: Request) {
  try {
    const authHeader = request.headers.get('authorization');
    if (!authHeader) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    const { role, family_id } = await getUserInfo(authHeader) || {};
    if (!role || (role !== 'admin' && role !== 'gia_dinh_chia_se')) return NextResponse.json({ error: 'Không có quyền' }, { status: 403 });

    const { searchParams } = new URL(request.url);
    const type = searchParams.get('type');
    const id = searchParams.get('id');

    if (!id) return NextResponse.json({ error: 'ID required' }, { status: 400 });

    const supabaseAdmin = createClient(supabaseUrl, supabaseServiceKey);
    const table = type === 'program' ? 'programs' : type === 'topic' ? 'topics' : type === 'group' ? 'groups' : null;
    if (!table) return NextResponse.json({ error: 'Invalid type' }, { status: 400 });

    // Ownership check for family users
    if (role === 'gia_dinh_chia_se' && family_id) {
      const { data: resource } = await supabaseAdmin.from(table).select('family_id').eq('id', id).single();
      if (resource?.family_id !== family_id) return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
    }

    const { error } = await supabaseAdmin.from(table).update({ is_deleted: true }).eq('id', id);
    if (error) return NextResponse.json({ error: error.message }, { status: 500 });
    return NextResponse.json({ success: true });
  } catch (err) {
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}