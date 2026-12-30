import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = { title:"동아캘린더", description:"동아마이스터고 학사일정과 자격증 시험 일정 관리" };
export default function RootLayout({children}:{children:React.ReactNode}) {
 return <html lang="ko"><body>{children}</body></html>;
}