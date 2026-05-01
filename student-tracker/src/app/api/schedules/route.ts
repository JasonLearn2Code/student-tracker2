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

    if (type === 'list') {
      let query = supabaseAdmin.from('schedules').select('*, group:groups(name), program:programs(name), topic:topics(title)').eq('is_deleted', false).gte('scheduled_at', new Date().toISOString()).order('scheduled_at');
      if (role === 'gia_dinh_chia_se' && family_id) query = query.eq('family_id', family_id);
      if (role === 'nguoi_chia_se') {
        query = query.select('*, schedule_shares(user_id)').contains('schedule_shares', [{ user_id: (await getUserInfo(authHeader))?.user?.id }]);
      }
      const { data } = await query;
      return NextResponse.json({ success: true, schedules: data || [] });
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
    const { type, ...data } = body;

    const supabaseAdmin = createClient(supabaseUrl, supabaseServiceKey);

    if (type === 'schedule') {
      if (!data.scheduled_at || !data.group_id) return NextResponse.json({ error: 'Thiếu thông tin bắt buộc' }, { status: 400 });
      let targetFamilyId = data.family_id;
      if (role === 'gia_dinh_chia_se' && family_id) targetFamilyId = family_id;
      const { data: schedule, error } = await supabaseAdmin.from('schedules').insert({ ...data, family_id: targetFamilyId }).select().single();
      if (error) return NextResponse.json({ error: error.message }, { status: 500 });
      return NextResponse.json({ success: true, schedule });
    }

    if (type === 'share') {
      if (!data.schedule_id || !data.user_id) return NextResponse.json({ error: 'Thiếu thông tin' }, { status: 400 });
      
      // Verify ownership - ALL roles must check
      const { data: sched } = await supabaseAdmin.from('schedules').select('family_id').eq('id', data.schedule_id).single();
      if (!sched) return NextResponse.json({ error: 'Schedule not found' }, { status: 404 });
      if (role === 'gia_dinh_chia_se' && family_id && sched.family_id !== family_id) return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
      
      const { data: share, error } = await supabaseAdmin.from('schedule_shares').upsert({ schedule_id: data.schedule_id, user_id: data.user_id }, { onConflict: 'schedule_id,user_id' }).select().single();
      if (error) return NextResponse.json({ error: error.message }, { status: 500 });
      return NextResponse.json({ success: true, share });
    }

    return NextResponse.json({ error: 'Invalid type' }, { status: 400 });
  } catch (err) {
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}

export async function PUT(request: Request) {
  try {
    const authHeader = request.headers.get('authorization');
    if (!authHeader) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    const { role, family_id } = await getUserInfo(authHeader) || {};
    if (!role || (role !== 'admin' && role !== 'gia_dinh_chia_se')) return NextResponse.json({ error: 'Không có quyền' }, { status: 403 });

    const { searchParams } = new URL(request.url);
    const id = searchParams.get('id');
    if (!id) return NextResponse.json({ error: 'ID required' }, { status: 400 });

    // Ownership check
    if (role === 'gia_dinh_chia_se' && family_id) {
      const supabaseCheck = createClient(supabaseUrl, supabaseServiceKey);
      const { data: sched } = await supabaseCheck.from('schedules').select('family_id').eq('id', id).single();
      if (sched?.family_id !== family_id) return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
    }

    const body = await request.json();
    
    // Validate and filter allowed fields
    const allowedFields = ['scheduled_at', 'duration_minutes', 'location', 'notes', 'status'];
    const updateData: Record<string, any> = {};
    
    if (body.duration_minutes !== undefined) {
      const duration = parseInt(body.duration_minutes);
      if (isNaN(duration) || duration <= 0 || duration > 480) {
        return NextResponse.json({ error: 'Thời lượng không hợp lệ (1-480 phút)' }, { status: 400 });
      }
      updateData.duration_minutes = duration;
    }
    if (body.scheduled_at) {
      const scheduledDate = new Date(body.scheduled_at);
      if (isNaN(scheduledDate.getTime())) {
        return NextResponse.json({ error: 'Ngày giờ không hợp lệ' }, { status: 400 });
      }
      updateData.scheduled_at = body.scheduled_at;
    }
    if (body.location !== undefined) updateData.location = body.location?.slice(0, 200) || null;
    if (body.notes !== undefined) updateData.notes = body.notes?.slice(0, 500) || null;
    if (body.status && ['scheduled', 'completed', 'cancelled'].includes(body.status)) updateData.status = body.status;

    if (Object.keys(updateData).length === 0) return NextResponse.json({ error: 'Không có dữ liệu để cập nhật' }, { status: 400 });
    const supabaseAdmin = createClient(supabaseUrl, supabaseServiceKey);
    const { data: schedule, error } = await supabaseAdmin.from('schedules').update(updateData).eq('id', id).select().single();
    if (error) return NextResponse.json({ error: error.message }, { status: 500 });
    return NextResponse.json({ success: true, schedule });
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
    const id = searchParams.get('id');
    if (!id) return NextResponse.json({ error: 'ID required' }, { status: 400 });

    // Ownership check
    if (role === 'gia_dinh_chia_se' && family_id) {
      const supabaseCheck = createClient(supabaseUrl, supabaseServiceKey);
      const { data: sched } = await supabaseCheck.from('schedules').select('family_id').eq('id', id).single();
      if (sched?.family_id !== family_id) return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
    }

    const supabaseAdmin = createClient(supabaseUrl, supabaseServiceKey);
    const { error } = await supabaseAdmin.from('schedules').update({ is_deleted: true }).eq('id', id);
    if (error) return NextResponse.json({ error: error.message }, { status: 500 });
    return NextResponse.json({ success: true });
  } catch (err) {
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}