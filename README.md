# 동아캘린더

동아마이스터고 학사일정과 기능사 시험 일정을 관리하는 Next.js + Supabase 스타터 프로젝트입니다.

## 현재 구현
- 이메일 회원가입 / 로그인 / 로그아웃
- 월간 캘린더와 일정 목록
- 관리자 전용 일정 등록 API
- 학교 일정 페이지에서 목록 후보 텍스트를 수집하는 서버 API
- 개인별 ICS 피드 토큰을 사용하는 캘린더 API 기본 골격

## 먼저 필요한 설정
1. Node.js 20 이상 설치
2. Supabase 프로젝트 생성
3. `supabase/schema.sql`을 Supabase SQL Editor에서 실행
4. `.env.example`을 `.env.local`로 복사하고 Supabase URL, anon key, service role key, 관리자 이메일 입력
5. `npm install` 후 `npm run dev`

## 관리자 설정
1. `.env.local`의 `ADMIN_EMAIL`에 사용할 관리자 이메일을 입력합니다.
2. 해당 이메일로 웹앱 회원가입을 하고 이메일 인증을 완료합니다.
3. Supabase SQL Editor에서 다음을 실행합니다. 이메일은 실제 관리자 이메일로 바꾸세요.
   ```sql
   update public.profiles p
   set role='admin'
   from auth.users u
   where p.id=u.id and lower(u.email)=lower('you@example.com');
   ```
4. 서버 환경변수의 `ADMIN_EMAIL`과 profiles.role이 모두 일치해야 관리자 페이지/API를 사용할 수 있습니다.
5. service role key는 절대 `NEXT_PUBLIC_` 접두사를 붙이지 말고 서버에만 보관합니다.

## 학교 일정 수집 관련 주의
학교 사이트의 페이지 구조를 이 실행 환경에서 확인하지 못했습니다. 현재 `/api/admin/school-import`는 HTML의 표/목록에서 날짜가 포함된 텍스트 후보를 추출하는 초기 어댑터입니다. 실제 운영 전 관리자 화면에서 후보를 검토·수정·승인하는 UI와 동아마이스터고 페이지의 DOM에 맞춘 날짜/제목 파서를 완성해야 합니다. 사이트 이용약관 및 robots 정책도 확인하세요.

## 캘린더 구독
`/api/calendar?token=개인feed_token`은 ICS를 반환합니다. 회원용 화면에서 로그인한 사용자의 feed_token을 안전하게 조회해 구독 URL을 보여주는 기능을 배포 전에 연결하세요. 현재 API는 전체 공용 일정 피드입니다. 토큰은 비밀번호처럼 취급하고 외부에 공유하지 마세요.
- iPhone: 설정 > 앱 > 캘린더 > 캘린더 계정 > 계정 추가 > 기타 > 구독 캘린더 추가
- Google Calendar: 웹의 다른 캘린더 > URL로 추가 (동기화 갱신 주기는 Google이 결정)

## 배포
Vercel에 Git 저장소를 연결하고 환경변수를 등록한 뒤 배포합니다. Supabase Auth의 Site URL 및 Redirect URLs에 배포 도메인을 추가하세요.

## 다음 개발 단계 (운영 전 필수)
- 학교 페이지 실제 DOM 기반 파서와 관리자 승인/중복 방지
- Q-Net 기능사 시험 일정 데이터 입력/검증 및 출처 링크
- ICS 구독 URL 발급 화면과 토큰 재발급/폐기
- 비로그인 접근 차단, rate limit, 이메일 인증 및 비밀번호 재설정
- 사용자 계정별 캘린더 구독이 아니라 전체 공개 일정 피드임을 명확히 안내하고 토큰 보호 강화
- 관리자 최초 생성 및 권한 부여를 Supabase Auth metadata 또는 별도 관리 절차로 고정
