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

function handleError(error: any, context: string = 'Operation') {
  console.error(`${context} error:`, error);
  return NextResponse.json({ error: 'Đã xảy ra lỗi. Vui lòng thử lại.' }, { status: 500 });
}

export async function GET(request: Request) {
  try {
    const authHeader = request.headers.get('authorization');
    if (!authHeader) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    const { role, family_id, user } = await getUserInfo(authHeader) || {};
    if (!role) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

    const supabaseAdmin = createClient(supabaseUrl, supabaseServiceKey);
    let query = supabaseAdmin.from('care_schedules').select('*, student:students(name), caregiver:profiles(email)').eq('is_deleted', false).order('scheduled_at');

    if (role === 'gia_dinh_chia_se' && family_id) query = query.eq('family_id', family_id);
    if (role === 'kip_cham_soc') query = query.eq('caregiver_id', user?.id);

    const { data } = await query;
    return NextResponse.json({ success: true, schedules: data || [] });
  } catch (err) {
    return handleError(err, 'GET care-schedules');
  }
}

export async function POST(request: Request) {
  try {
    const authHeader = request.headers.get('authorization');
    if (!authHeader) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    const { role, family_id } = await getUserInfo(authHeader) || {};
    if (!role || (role !== 'admin' && role !== 'gia_dinh_chia_se' && role !== 'kip_cham_soc')) return NextResponse.json({ error: 'Không có quyền' }, { status: 403 });

    const body = await request.json();
    const { student_id, caregiver_id, scheduled_at, duration_minutes, care_type, notes } = body;

    if (!scheduled_at || !student_id) return NextResponse.json({ error: 'Thiếu thông tin bắt buộc' }, { status: 400 });

    // Validate UUIDs
    const uuidRegex = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
    if (student_id && !uuidRegex.test(student_id)) return NextResponse.json({ error: 'ID học viên không hợp lệ' }, { status: 400 });
    if (caregiver_id && !uuidRegex.test(caregiver_id)) return NextResponse.json({ error: 'ID người chăm sóc không hợp lệ' }, { status: 400 });

    let targetFamilyId = family_id;
    if (role === 'gia_dinh_chia_se' && !family_id) {
      const { data: std } = await createClient(supabaseUrl, supabaseServiceKey).from('students').select('family_id').eq('id', student_id).single();
      targetFamilyId = std?.family_id;
    }

    const supabaseAdmin = createClient(supabaseUrl, supabaseServiceKey);
    const { data: schedule, error } = await supabaseAdmin.from('care_schedules').insert({ student_id, caregiver_id, scheduled_at, duration_minutes: duration_minutes || 60, care_type, notes, family_id: targetFamilyId }).select().single();
    if (error) return NextResponse.json({ error: 'Không thể tạo lịch chăm sóc' }, { status: 500 });
    return NextResponse.json({ success: true, schedule });
  } catch (err) {
    return handleError(err, 'POST care-schedules');
  }
}

export async function PUT(request: Request) {
  try {
    const authHeader = request.headers.get('authorization');
    if (!authHeader) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    const { role, family_id, user } = await getUserInfo(authHeader) || {};
    if (!role || (role !== 'admin' && role !== 'gia_dinh_chia_se' && role !== 'kip_cham_soc')) return NextResponse.json({ error: 'Không có quyền' }, { status: 403 });

    const { searchParams } = new URL(request.url);
    const id = searchParams.get('id');
    if (!id) return NextResponse.json({ error: 'ID required' }, { status: 400 });

    const supabaseAdmin = createClient(supabaseUrl, supabaseServiceKey);

    // Ownership check
    if (role === 'gia_dinh_chia_se' && family_id) {
      const { data: sched } = await supabaseAdmin.from('care_schedules').select('family_id').eq('id', id).single();
      if (sched?.family_id !== family_id) return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
    } else if (role === 'kip_cham_soc') {
      const { data: sched } = await supabaseAdmin.from('care_schedules').select('caregiver_id').eq('id', id).single();
      if (sched?.caregiver_id !== user?.id) return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
    }

    const body = await request.json();
    const allowedFields = ['scheduled_at', 'duration_minutes', 'care_type', 'notes', 'status'];
    const updateData: Record<string, any> = {};
    
    if (body.duration_minutes !== undefined) {
      const duration = parseInt(body.duration_minutes);
      if (isNaN(duration) || duration <= 0 || duration > 480) return NextResponse.json({ error: 'Thời lượng không hợp lệ' }, { status: 400 });
      updateData.duration_minutes = duration;
    }
    if (body.scheduled_at) updateData.scheduled_at = body.scheduled_at;
    if (body.care_type) updateData.care_type = body.care_type?.slice(0, 100);
    if (body.notes) updateData.notes = body.notes?.slice(0, 500);
    if (body.status && ['scheduled', 'completed', 'cancelled'].includes(body.status)) updateData.status = body.status;

    if (Object.keys(updateData).length === 0) return NextResponse.json({ error: 'Không có dữ liệu để cập nhật' }, { status: 400 });

    const { data: schedule, error } = await supabaseAdmin.from('care_schedules').update(updateData).eq('id', id).select().single();
    if (error) return NextResponse.json({ error: 'Không thể cập nhật lịch' }, { status: 500 });
    return NextResponse.json({ success: true, schedule });
  } catch (err) {
    return handleError(err, 'PUT care-schedules');
  }
}

export async function DELETE(request: Request) {
  try {
    const authHeader = request.headers.get('authorization');
    if (!authHeader) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    const { role, family_id, user } = await getUserInfo(authHeader) || {};
    if (!role) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

    const { searchParams } = new URL(request.url);
    const id = searchParams.get('id');
    if (!id) return NextResponse.json({ error: 'ID required' }, { status: 400 });

    const supabaseAdmin = createClient(supabaseUrl, supabaseServiceKey);

    if (role === 'gia_dinh_chia_se' && family_id) {
      const { data: sched } = await supabaseAdmin.from('care_schedules').select('family_id').eq('id', id).single();
      if (sched?.family_id !== family_id) return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
    } else if (role === 'kip_cham_soc') {
      const { data: sched } = await supabaseAdmin.from('care_schedules').select('caregiver_id').eq('id', id).single();
      if (sched?.caregiver_id !== user?.id) return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
    }

    const { error } = await supabaseAdmin.from('care_schedules').update({ is_deleted: true }).eq('id', id);
    if (error) return NextResponse.json({ error: 'Không thể hủy lịch' }, { status: 500 });
    return NextResponse.json({ success: true });
  } catch (err) {
    return handleError(err, 'DELETE care-schedules');
  }
}