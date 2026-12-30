import { createClient } from "@/lib/supabase/server";
export async function currentUser() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  return user;
}
export async function isAdmin() {
  const user = await currentUser();
  if (!user) return false;
  // 관리자 이메일은 서버 환경변수와 일치해야 하며, DB의 role도 함께 확인합니다.
  if (user.email?.toLowerCase() !== process.env.ADMIN_EMAIL?.toLowerCase()) return false;
  const { data } = await (await createClient()).from("profiles").select("role").eq("id", user.id).maybeSingle();
  return data?.role === "admin";
}