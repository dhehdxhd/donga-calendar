import { NextResponse } from "next/server";
import { isAdmin, currentUser } from "@/lib/auth";
import { createClient } from "@/lib/supabase/server";

export async function POST(req: Request) {
  if (!await isAdmin()) return NextResponse.json({ error: "관리자 권한이 필요합니다." }, { status: 403 });
  const body = await req.json();
  if (!body.title || !body.start_at || !body.end_at) return NextResponse.json({ error: "필수 항목을 입력하세요." }, { status: 400 });
  const supabase = await createClient();
  const user = await currentUser();
  const { error } = await supabase.from("events").insert({
    title: String(body.title).slice(0, 200),
    start_at: body.start_at,
    end_at: body.end_at,
    category: body.category ?? "other",
    created_by: user?.id
  });
  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json({ ok: true });
}
