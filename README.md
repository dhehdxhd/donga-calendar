# 동아캘린더

동아마이스터고 학사일정과 기능사 시험 일정을 통합 관리하는 Next.js + Supabase 앱입니다.

## 포함 기능
- 이메일 회원가입 / 로그인 / 로그아웃
- 월간 캘린더와 일정 목록
- 단일 관리자 이메일 및 DB role 확인
- 관리자 전용 일정 등록 API (일반 회원은 읽기 전용)
- 학교 일정 페이지 HTML의 일정 후보 텍스트 수집
- 개인 토큰 기반 ICS 캘린더 구독 (iPhone / Google Calendar)

## 배포 전제
Supabase 프로젝트 및 DB 정책은 이미 구성되어 있습니다. 앱은 Supabase publishable key만 사용하며 service_role key를 필요로 하지 않습니다.

## 환경 변수
`.env.example`을 `.env.local`로 복사한 뒤 값을 설정합니다.
- `NEXT_PUBLIC_SUPABASE_URL`: Supabase 프로젝트 URL
- `NEXT_PUBLIC_SUPABASE_ANON_KEY`: Supabase publishable key (sb_publishable_ 형식도 사용 가능)
- `ADMIN_EMAIL`: `gisu090629@gmail.com`
- `SCHOOL_SCHEDULE_URL`: 학교 일정 페이지 URL
- `NEXT_PUBLIC_SITE_URL`: 실제 Vercel 배포 도메인

## 개발
- Node.js 20 이상
- `npm install`
- `npm run dev`

## 관리자
관리자 계정은 `gisu090629@gmail.com`이며 Supabase profiles.role이 admin으로 확인되어 있습니다. 관리자 페이지는 `/admin`입니다.

## 캘린더 구독
로그인 후 `/calendar`에서 개인 ICS 주소를 확인할 수 있습니다. 주소에 포함된 token은 비밀번호처럼 보호하세요.

## 남은 작업 / 운영 주의
- 학교 사이트 수집기는 현재 일정 후보 텍스트만 추출합니다. 실제 DOM 날짜/제목 파싱, 관리자 검토/승인, 중복 방지까지 완성되지 않았습니다.
- 기능사 시험 일정은 아직 자동 연동되어 있지 않습니다. 공식 Q-Net 데이터를 확인해 관리자가 등록해야 합니다.
- 일정 수정/삭제 UI는 아직 포함되지 않았습니다. 현재 관리자는 일정 등록만 할 수 있습니다.
- 실제 배포 후 Supabase Auth의 Site URL 및 Redirect URLs에 Vercel 도메인을 추가해야 합니다.
