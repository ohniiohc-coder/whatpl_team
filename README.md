# SoundWave — 음악 스트리밍 서비스

SoundCloud 스타일의 음악 스트리밍 플랫폼.  
Node.js + Express (백엔드) / React + Vite (프론트엔드) / AWS S3 또는 로컬 스토리지 (파일 저장)

---

## 주요 기능

| 카테고리 | 기능 |
|---|---|
| **인증** | 회원가입, 로그인 (JWT), 아이디 찾기, 비밀번호 재설정, 프로필 이미지 업로드 |
| **트랙** | 업로드 (오디오 + 커버), 목록 조회, 검색, 장르 필터, 재생수 집계, 트렌딩 |
| **플레이어** | WaveSurfer.js 파형 시각화, 재생 대기열, NowPlaying 패널, 세션 저장 |
| **플레이리스트** | 생성/수정/삭제, 트랙 추가·제거, 기본 재생목록 자동 생성 |
| **크리에이터** | Creator 역할 신청 → 관리자 승인, 음원 업로드·수정·삭제 요청 |
| **소셜** | 트랙 좋아요, 아티스트 팔로우, 최근 재생 기록 |
| **알림** | 신규 음원 알림, 크리에이터 신청 결과, 계정 상태 변경 등 |
| **어드민** | 회원 관리(활성화/비활성화), 트랙 소프트·영구 삭제, 삭제 요청 승인/반려 |
| **사이트 설정** | 테마 컬러(4색), 로고 이미지, 히어로 배경 이미지 관리자 변경 |
| **서버 모니터링** | CPU/메모리/프로세스 상태, 요청 통계, 에러율 (관리자 전용) |

---

## 프로젝트 구조

```
202605261822/
├── package.json              # 루트 스크립트 (install:all, dev:backend, dev:frontend)
├── backend/
│   ├── server.js             # Express 앱 진입점
│   ├── .env.example
│   ├── middleware/
│   │   ├── authMiddleware.js # JWT 인증, 관리자 2차 인증
│   │   └── statsMiddleware.js
│   ├── routes/
│   │   ├── auth.js           # 회원가입/로그인/프로필
│   │   ├── tracks.js         # 트랙 CRUD, 트렌딩
│   │   ├── playlists.js      # 플레이리스트 CRUD
│   │   ├── likedTracks.js    # 좋아요
│   │   ├── followedArtists.js# 아티스트 팔로우
│   │   ├── creatorRequests.js# Creator 신청
│   │   ├── creators.js       # 크리에이터 프로필
│   │   ├── myTracks.js       # 내 트랙 관리
│   │   ├── recentlyPlayed.js # 최근 재생 기록
│   │   ├── playerSessions.js # 플레이어 세션
│   │   ├── search.js         # 통합 검색
│   │   ├── notifications.js  # 알림
│   │   ├── siteSettings.js   # 사이트 설정 조회
│   │   └── admin.js          # 관리자 기능 전체
│   ├── lib/
│   │   ├── s3.js             # AWS S3 / 로컬 업로드 설정
│   │   ├── store.js          # 트랙 스토어
│   │   ├── userStore.js
│   │   ├── playlistStore.js
│   │   ├── likedTrackStore.js
│   │   ├── followedArtistStore.js
│   │   ├── notificationStore.js
│   │   ├── recentlyPlayedStore.js
│   │   ├── playerSessionStore.js
│   │   ├── creatorRequestStore.js
│   │   ├── trackDeleteRequestStore.js
│   │   ├── siteSettingsStore.js
│   │   ├── hardDeleteLogStore.js
│   │   └── serverStats.js
│   ├── data/                 # JSON 파일 기반 데이터 저장소
│   │   ├── tracks.json
│   │   ├── users.json
│   │   ├── playlists.json
│   │   ├── likedTracks.json
│   │   ├── followedArtists.json
│   │   ├── notifications.json
│   │   ├── playerSessions.json
│   │   ├── recentlyPlayed.json
│   │   ├── siteSettings.json
│   │   ├── trackDeleteRequests.json
│   │   ├── creatorRequests.json
│   │   └── hardDeleteLogs.json
│   └── uploads/              # 로컬 파일 저장 디렉토리
│       ├── audio/
│       ├── covers/
│       └── site/             # 로고·히어로 배경 이미지
└── frontend/
    └── src/
        ├── App.jsx
        ├── main.jsx
        ├── context/
        │   └── AuthContext.jsx
        ├── hooks/
        │   └── usePlayer.jsx  # 전역 오디오 상태
        ├── api/               # axios API 함수
        │   ├── auth.js, tracks.js, playlists.js
        │   ├── likes.js, followedArtists.js
        │   ├── creators.js, creatorRequests.js
        │   ├── myTracks.js, recentlyPlayed.js
        │   ├── playerSession.js, search.js
        │   ├── notifications.js, siteSettings.js
        │   ├── adminAuth.js, adminTracks.js
        │   └── adminUsers.js, adminMonitoring.js
        ├── components/
        │   ├── Navbar.jsx, Footer.jsx
        │   ├── PlayerBar.jsx       # 하단 고정 플레이어
        │   ├── TrackCard.jsx
        │   ├── NowPlayingPanel.jsx # WaveSurfer 파형 + 상세
        │   ├── QueuePanel.jsx      # 재생 대기열
        │   ├── EditTrackModal.jsx
        │   └── AddToPlaylistModal.jsx
        ├── pages/
        │   ├── Home.jsx, Explore.jsx, SearchResults.jsx
        │   ├── TrackDetail.jsx, Upload.jsx
        │   ├── PlaylistsPage.jsx, PlaylistDetail.jsx
        │   ├── Login.jsx, Signup.jsx
        │   ├── FindId.jsx, ResetPassword.jsx
        │   ├── MyPage.jsx, CreatorDetail.jsx
        │   ├── Admin.jsx
        │   └── About.jsx, Terms.jsx, Privacy.jsx, Support.jsx
        └── utils/
            ├── theme.js             # CSS 변수로 테마 적용
            └── extractCoverColor.js
```

---

## 사용자 역할

| 역할 | 권한 |
|---|---|
| `user` | 청취, 좋아요, 팔로우, 플레이리스트 관리, Creator 신청 가능 |
| `creator` | user 권한 + 음원 업로드·수정·삭제 요청 |
| `admin` | 전체 권한 + 회원·트랙 관리, 사이트 설정, 서버 모니터링 |

---

## AWS S3 버킷 설정

1. **S3 버킷 생성** (서울 리전: `ap-northeast-2` 권장)
2. **버킷 정책** — 퍼블릭 읽기 허용 (또는 CloudFront 사용)

```json
{
  "Version": "2012-10-17",
  "Statement": [
    {
      "Sid": "PublicRead",
      "Effect": "Allow",
      "Principal": "*",
      "Action": "s3:GetObject",
      "Resource": "arn:aws:s3:::YOUR-BUCKET-NAME/*"
    }
  ]
}
```

3. **CORS 설정** (S3 버킷 → 권한 → CORS)

```json
[
  {
    "AllowedHeaders": ["*"],
    "AllowedMethods": ["GET", "PUT", "POST", "DELETE", "HEAD"],
    "AllowedOrigins": ["http://localhost:5173", "https://YOUR-DOMAIN.com"],
    "ExposeHeaders": ["ETag"]
  }
]
```

4. **IAM 사용자** 생성 후 `AmazonS3FullAccess` 권한 연결  
   → Access Key ID / Secret Access Key 발급

> S3를 사용하지 않으면 `uploads/` 디렉토리에 로컬 저장됩니다.

---

## 실행 방법

### 1. 의존성 설치

```bash
# 루트에서 한 번에
npm run install:all

# 또는 각각
cd backend && npm install
cd ../frontend && npm install
```

### 2. 환경변수 설정

```bash
cd backend
cp .env.example .env
# .env 파일을 열어 값 입력
```

`.env` 예시:
```
PORT=5000
JWT_SECRET=your-secret-key

# AWS S3 설정 (없으면 로컬 저장)
AWS_REGION=ap-northeast-2
AWS_ACCESS_KEY_ID=AKIA...
AWS_SECRET_ACCESS_KEY=...
S3_BUCKET_NAME=my-soundwave-bucket

# CloudFront (선택 - 없으면 S3 직접 URL 사용)
CLOUDFRONT_DOMAIN=
```

### 3. 서버 실행 (터미널 2개)

```bash
# 터미널 1 — 백엔드
npm run dev:backend

# 터미널 2 — 프론트엔드
npm run dev:frontend
```

브라우저에서 `http://localhost:5173` 접속

---

## API 엔드포인트

### 인증 (`/api/auth`)
| Method | Path | 인증 | 설명 |
|---|---|---|---|
| GET | `/check-id` | - | 아이디 중복 확인 |
| GET | `/check-artist-name` | - | 아티스트명 중복 확인 |
| POST | `/signup` | - | 회원가입 (multipart) |
| POST | `/login` | - | 로그인 → JWT 반환 |
| GET | `/me` | 필요 | 내 정보 조회 |
| PATCH | `/me` | 필요 | 내 정보 수정 |
| POST | `/me/profile-image` | 필요 | 프로필 이미지 업로드 |
| PATCH | `/change-password` | 필요 | 비밀번호 변경 |
| POST | `/find-id` | - | 아이디 찾기 |
| POST | `/reset-password` | - | 비밀번호 초기화 |

### 트랙 (`/api/tracks`)
| Method | Path | 인증 | 설명 |
|---|---|---|---|
| GET | `/` | - | 목록 조회 (`genre`, `search` 쿼리) |
| GET | `/trending` | - | 트렌딩 (`range`, `limit` 쿼리) |
| GET | `/:id` | - | 단일 조회 |
| POST | `/` | creator+ | 업로드 (multipart: audio, cover) |
| PATCH | `/:id` | creator+ | 트랙 정보 수정 |
| POST | `/:id/play` | - | 재생수 증가 |
| DELETE | `/:id` | admin | 삭제 |

### 플레이리스트 (`/api/playlists`)
| Method | Path | 설명 |
|---|---|---|
| GET | `/` | 내 플레이리스트 목록 |
| POST | `/` | 새 플레이리스트 생성 |
| GET | `/:id` | 단일 조회 (트랙 포함) |
| PATCH | `/:id` | 이름 변경 |
| DELETE | `/:id` | 삭제 |
| POST | `/:id/tracks` | 트랙 추가 |
| DELETE | `/:id/tracks/by-id/:trackId` | 트랙 제거 |
| PUT | `/:id/tracks` | 전체 트랙 교체 (대기열 동기화) |

### 소셜
| Method | Path | 설명 |
|---|---|---|
| GET/POST/DELETE | `/api/likes` | 좋아요 조회/추가/취소 |
| GET/POST/DELETE | `/api/followed-artists` | 팔로우 조회/추가/취소 |
| GET/POST | `/api/recently-played` | 최근 재생 조회/기록 |
| GET/PUT | `/api/player-session` | 플레이어 세션 저장/복원 |

### 크리에이터
| Method | Path | 설명 |
|---|---|---|
| POST | `/api/creator-requests` | Creator 신청 |
| GET | `/api/creator-requests/me` | 내 신청 상태 조회 |
| GET | `/api/creators/:creatorId` | 크리에이터 프로필 + 트랙 |
| GET | `/api/my/tracks` | 내 업로드 트랙 목록 |
| POST | `/api/my/tracks/:id/delete-request` | 트랙 삭제 요청 |

### 알림 (`/api/notifications`)
| Method | Path | 설명 |
|---|---|---|
| GET | `/` | 전체 알림 목록 |
| GET | `/unread-count` | 읽지 않은 알림 수 |
| PATCH | `/:id/read` | 단일 읽음 처리 |
| PATCH | `/read-all` | 전체 읽음 처리 |
| DELETE | `/:id` | 알림 삭제 |

### 검색
| Method | Path | 설명 |
|---|---|---|
| GET | `/api/search?q=` | 트랙 + 크리에이터 통합 검색 |

### 사이트 설정
| Method | Path | 설명 |
|---|---|---|
| GET | `/api/site-settings` | 테마·로고·배경 조회 |

### 관리자 (`/api/admin`) — admin 역할 필요
| Method | Path | 설명 |
|---|---|---|
| POST | `/reauth` | 2차 비밀번호 인증 (15분 토큰 발급) |
| GET | `/tracks` | 삭제 트랙 포함 전체 목록 |
| PATCH | `/tracks/:id` | 트랙 정보 수정 |
| DELETE | `/tracks/:id` | 소프트 삭제 |
| DELETE | `/tracks/:id/hard` | 영구 삭제 (재인증 토큰 필요) |
| GET | `/track-delete-requests` | 삭제 요청 목록 |
| PATCH | `/track-delete-requests/:id/approve` | 삭제 요청 승인 |
| PATCH | `/track-delete-requests/:id/reject` | 삭제 요청 반려 |
| GET | `/creator-requests` | Creator 신청 목록 |
| PATCH | `/creator-requests/:id/approve` | Creator 신청 승인 |
| PATCH | `/creator-requests/:id/reject` | Creator 신청 반려 |
| GET | `/users` | 회원 목록 |
| PATCH | `/users/:id/deactivate` | 회원 비활성화 |
| PATCH | `/users/:id/activate` | 회원 활성화 |
| PATCH | `/site-settings` | 테마 컬러 변경 |
| POST | `/site-settings/logo` | 로고 이미지 업로드 |
| POST | `/site-settings/hero-background` | 히어로 배경 업로드 |
| GET | `/server-monitoring` | 서버 리소스 모니터링 |

---

## 기술 스택

| 구분 | 기술 |
|---|---|
| 백엔드 | Node.js, Express 4, JWT (`jsonwebtoken`), bcryptjs, multer, multer-s3 |
| 스토리지 | AWS S3 SDK v3 (`@aws-sdk/client-s3`) 또는 로컬 `uploads/` |
| 데이터 저장 | JSON 파일 (`data/*.json`) — 인메모리 + 파일 동기화 방식 |
| 프론트엔드 | React 18, React Router v6, Axios, WaveSurfer.js 7 |
| 빌드 | Vite 5, @vitejs/plugin-react |

---

## 향후 추가 예정 (로드맵)

- [ ] AWS DynamoDB 또는 RDS 연동 (현재 JSON 파일 기반)
- [ ] CloudFront CDN 스트리밍 최적화
- [ ] 댓글 기능
- [ ] AWS Elastic Beanstalk 또는 EC2 배포
- [ ] 이메일 인증 기반 비밀번호 재설정
