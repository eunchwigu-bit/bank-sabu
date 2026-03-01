# 뱅크싸부 (Bank Sabu)

은행 취준생을 위한 전문 코칭 플랫폼입니다. 은행권 경력 10년차 현직자 코치가 제공하는 체계적인 취업 준비 프로그램입니다.

## 주요 기능

- 🔐 **SNS 로그인**: 네이버, 카카오, 구글 간편 로그인
- 📹 **강의 영상**: 전문 코치가 제작한 실전 중심 강의
- 📄 **학습 자료**: 체계적으로 정리된 PDF 자료
- 💬 **Q&A 게시판**: 실시간 질문과 답변

## 기술 스택

- **Framework**: Next.js 16.1.6
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Authentication**: NextAuth.js v5
- **Database**: Prisma + SQLite

## 시작하기

### 1. 패키지 설치

```bash
npm install
```

### 2. 환경 변수 설정

프로젝트 루트에 `.env` 파일을 생성하고 다음 내용을 추가하세요:

```env
# Database
DATABASE_URL="file:./dev.db"

# NextAuth
NEXTAUTH_URL="http://localhost:3000"
NEXTAUTH_SECRET="your-secret-key-here"

# Naver OAuth
NAVER_CLIENT_ID="your-naver-client-id"
NAVER_CLIENT_SECRET="your-naver-client-secret"

# Kakao OAuth
KAKAO_CLIENT_ID="your-kakao-client-id"
KAKAO_CLIENT_SECRET="your-kakao-client-secret"

# Google OAuth
GOOGLE_CLIENT_ID="your-google-client-id"
GOOGLE_CLIENT_SECRET="your-google-client-secret"
```

### 3. NEXTAUTH_SECRET 생성

터미널에서 다음 명령어를 실행하여 시크릿 키를 생성하세요:

```bash
openssl rand -base64 32
```

생성된 키를 `.env` 파일의 `NEXTAUTH_SECRET`에 입력하세요.

### 4. OAuth 앱 설정

#### 네이버
1. [네이버 개발자 센터](https://developers.naver.com/) 접속
2. 애플리케이션 등록
3. 서비스 URL: `http://localhost:3000`
4. Callback URL: `http://localhost:3000/api/auth/callback/naver`

#### 카카오
1. [카카오 개발자 센터](https://developers.kakao.com/) 접속
2. 애플리케이션 등록
3. Redirect URI: `http://localhost:3000/api/auth/callback/kakao`

#### 구글
1. [Google Cloud Console](https://console.cloud.google.com/) 접속
2. OAuth 2.0 클라이언트 ID 생성
3. 승인된 리디렉션 URI: `http://localhost:3000/api/auth/callback/google`

### 5. 데이터베이스 초기화

```bash
npx prisma generate
npx prisma db push
```

### 6. 개발 서버 실행

```bash
npm run dev
```

브라우저에서 [http://localhost:3000](http://localhost:3000)을 열어 확인하세요.

## 프로젝트 구조

```
bank-sabu/
├── prisma/
│   └── schema.prisma          # 데이터베이스 스키마
├── src/
│   ├── app/
│   │   ├── api/
│   │   │   └── auth/
│   │   │       └── [...nextauth]/
│   │   │           └── route.ts    # NextAuth API 라우트
│   │   ├── auth/
│   │   │   └── signin/
│   │   │       └── page.tsx        # 로그인 페이지
│   │   ├── layout.tsx              # 루트 레이아웃
│   │   └── page.tsx                # 메인 페이지
│   ├── components/
│   │   ├── Navbar.tsx              # 네비게이션 바
│   │   └── SessionProvider.tsx     # 세션 프로바이더
│   ├── lib/
│   │   └── prisma.ts               # Prisma 클라이언트
│   ├── types/
│   │   └── next-auth.d.ts          # NextAuth 타입 정의
│   └── auth.ts                     # NextAuth 설정
└── package.json
```

## 다음 단계

- [ ] 강의 관리 페이지 구현
- [ ] 영상 업로드 기능
- [ ] PDF 업로드 기능
- [ ] Q&A 게시판 구현
- [ ] 관리자 대시보드

## 라이선스

이 프로젝트는 개인 프로젝트입니다.
