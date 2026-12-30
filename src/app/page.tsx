import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import { signOut } from "@/app/signout";
export default async function Home() {
 const supabase=await createClient();
 const {data:{user}}=await supabase.auth.getUser();
 const {data:events}=await supabase.from("events").select("*").order("start_at").limit(100);
 const today=new Date(); const year=today.getFullYear(), month=today.getMonth();
 const first=new Date(year,month,1), offset=first.getDay(), days=new Date(year,month+1,0).getDate();
 const cells=Array.from({length:Math.ceil((offset+days)/7)*7},(_,i)=>i-offset+1);
 const byDay=(d:number)=>events?.filter(e=>{const x=new Date(e.start_at);return x.getFullYear()===year&&x.getMonth()===month&&x.getDate()===d})??[];
 return <main className="shell">
  <header className="top"><div className="brand">동아<span>캘린더</span></div><nav className="row">{user?<><span className="small">{user.email}</span><form action={signOut}><button className="btn secondary">로그아웃</button></form><Link className="btn secondary" href="/admin">관리자</Link></>:<><Link href="/login">로그인</Link><Link className="btn" href="/signup">회원가입</Link></>}</nav></header>
  <section className="panel" style={{marginBottom:18}}>
   <div className="row" style={{justifyContent:"space-between"}}><div><div className="small">MY SCHOOL & EXAM SCHEDULE</div><h1 style={{margin:"7px 0",fontSize:28}}>나의 모든 일정을 한눈에.</h1><p className="small">학교 학사일정과 기능사 시험 일정을 한곳에서 관리하세요.</p></div><span className="tag">아이폰 · 안드로이드</span></div>
  </section>
  <section className="panel">
   <div className="row" style={{justifyContent:"space-between",marginBottom:16}}><h2 style={{margin:0}}>{year}년 {month+1}월</h2><span className="small">등록된 일정 {events?.length??0}개</span></div>
   <div className="grid">{["일","월","화","수","목","금","토"].map(x=><div key={x} className="small" style={{textAlign:"center",fontWeight:700}}>{x}</div>)}
    {cells.map((d,i)=><div className="day" key={i}><div className={d<1||d>days?"muted":""}>{d<1?new Date(year,month-1,0).getDate()+d:d>days?d-days:d}</div>{d>=1&&d<=days&&byDay(d).slice(0,3).map(e=><div className="event" key={e.id}>{e.title}</div>)}</div>)}
   </div>
  </section>
  <section className="panel" style={{marginTop:18}}>
   <h3 style={{marginTop:0}}>다가오는 일정</h3>
   {(events??[]).filter(e=>new Date(e.end_at)>=new Date()).slice(0,8).map(e=><div key={e.id} className="row" style={{padding:"10px 0",borderTop:"1px solid #eef1f6"}}><span className="tag">{e.category==="school"?"학교":e.category==="exam"?"시험":"기타"}</span><div style={{flex:1}}><b>{e.title}</b><div className="small">{new Date(e.start_at).toLocaleDateString("ko-KR")}{e.location?` · ${e.location}`:""}</div></div></div>)}
   {(!events||events.length===0)&&<p className="small">아직 등록된 일정이 없습니다.</p>}
   {user&&<p className="small" style={{marginTop:18}}>휴대폰 캘린더 연동은 로그인 후 <Link href="/calendar">내 캘린더 연동 페이지</Link>에서 설정할 수 있습니다.</p>}
  </section>
 </main>;
}