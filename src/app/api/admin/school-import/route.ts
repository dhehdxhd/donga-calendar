
import { NextResponse } from "next/server";
import { isAdmin } from "@/lib/auth";
import * as cheerio from "cheerio";

export const runtime = "nodejs";

export async function POST() {
  if (!(await isAdmin())) {
    return NextResponse.json(
      { error: "관리자 권한이 필요합니다." },
      { status: 403 }
    );
  }

  const url = process.env.SCHOOL_SCHEDULE_URL;

  if (!url) {
    return NextResponse.json(
      { error: "SCHOOL_SCHEDULE_URL 설정이 없습니다." },
      { status: 500 }
    );
  }

  try {
    const res = await fetch(url, {
      headers: {
        "User-Agent": "DongaCalendar/1.0 (school schedule importer)"
      },
      cache: "no-store"
    });

    if (!res.ok) {
      throw new Error(`학교 사이트 응답 오류: ${res.status}`);
    }

    const html = await res.text();
    const $ = cheerio.load(html);
    const candidates: string[] = [];

    const datePattern = new RegExp(
      "\\d{4}[.]?\\d{1,2}[.]\\d{1,2}|\\d{1,2}[.]\\d{1,2}|\\d{1,2}\\s*월\\s*\\d{1,2}\\s*일"
    );

    $(
      "table tr, .list li, .board-list li, .schedule-list li"
    ).each((_, el) => {
      const text = $(el)
        .text()
        .replace(/\s+/g, " ")
        .trim();

      if (text.length > 2 && datePattern.test(text)) {
        candidates.push(text);
      }
    });

    return NextResponse.json({
      count: candidates.length,
      candidates: candidates.slice(0, 150),
      note: "추출 후보입니다. 실제 일정 등록 전 원문 확인이 필요합니다."
    });
  } catch (e) {
    return NextResponse.json(
      {
        error:
          e instanceof Error
            ? e.message
            : "학교 일정 수집 오류"
      },
      { status: 502 }
    );
  }
}
