import {NextResponse} from "next/server";import ical from "ical-generator";import {supabaseAdmin} from "@/lib/supabase/admin";
export async function GET(req:Request){const token=new URL(req.url).searchParams.get("token");if(!token)return new NextResponse("Missing token",{status:401});
 const {data:profile}=await supabaseAdmin.from("profiles").select("id").eq("feed_token",token).maybeSingle();if(!profile)return new NextResponse("Invalid token",{status:403});
 const {data:events,error}=await supabaseAdmin.from("events").select("*").order("start_at");if(error)return new NextResponse("Calendar unavailable",{status:500});
 const cal=ical({name:"동아캘린더",timezone:"Asia/Seoul"});for(const e of events??[])cal.createEvent({id:e.id, start:new Date(e.start_at),end:new Date(e.end_at),summary:e.title,description:e.description??"",location:e.location??""});
 return new NextResponse(cal.toString(),{headers:{"Content-Type":"text/calendar; charset=utf-8","Content-Disposition":'attachment; filename="donga-calendar.ics"',"Cache-Control":"no-store"}});
}