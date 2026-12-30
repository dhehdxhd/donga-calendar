import {redirect} from "next/navigation";
import {currentUser} from "@/lib/auth";
import {createClient} from "@/lib/supabase/server";
export default async function Calendar(){
 const user=await currentUser(); if(!user) redirect("/login");
 const supabase=await createClient();
 const {data:profile}=await supabase.from("profiles").select("feed_token").eq("id",user.id).maybeSingle();
 const rawBase = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";
const base = rawBase.endsWith("/") ? rawBase.slice(0, -1) : rawBase;
 const feed=profile?.feed_token?`${base}/api/calendar?token=${profile.feed_token}`:null;
 return <main className="shell"><a href="/">← 캘린더</a><section className="panel" style={{marginTop:20}}>
 <h1>휴대폰 캘린더 연동</h1><p>아래 구독 주소를 아이폰 또는 구글 캘린더에 추가하면 동아캘린더의 공개 일정이 표시됩니다.</p>
 {feed?<><label>나의 ICS 구독 주소</label><input className="field" readOnly value={feed}/><a className="btn" href={feed}>ICS 파일 열기</a></>:<p className="small">프로필이 아직 생성되지 않았습니다. 관리자에게 문의하세요.</p>}
 <hr/><h3>아이폰</h3><p className="small">설정 → 앱 → 캘린더 → 캘린더 계정 → 계정 추가 → 기타 → 구독 캘린더 추가에서 주소를 입력하세요.</p>
 <h3>안드로이드 / Google Calendar</h3><p className="small">Google Calendar 웹사이트의 다른 캘린더 옆 + → URL로 추가에서 주소를 입력하세요. 휴대폰 앱은 Google 계정 동기화를 통해 표시됩니다.</p>
 <p className="small">구독 갱신 시점은 기기 및 캘린더 제공업체에 따라 다릅니다. ICS 주소는 개인 토큰이 포함되므로 다른 사람에게 공유하지 마세요.</p>
 </section></main>;
}
