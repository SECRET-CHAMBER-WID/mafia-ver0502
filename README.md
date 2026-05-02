# DEEP NETWORK · 잠입자 색출 작전

다크웹 컨셉의 모바일 멀티 디바이스 마피아 추리 게임. 6명(또는 4–12명)의 플레이어가 각자 자신의 휴대폰으로 접속해 운영자(마스터)가 진행하는 토론과 투표를 통해 잠입자를 색출합니다.

> **Find the moles. Save the network.**

---

## ✨ 주요 기능

- 🎭 **6가지 직업** — 마피아, 시민, 경찰, 의사, 군인, 정치인 (정치인은 ×2 표 가중치)
- ⚙️ **운영자 설정 패널** — 총 인원, 직업별 인원, 기본 타이머 시간 자유 조정
- ⏱️ **실시간 타이머** — 운영자가 시작/일시정지/재개/정지/재시작
- 🩸 **마피아 비밀 채널** — 마피아끼리만 채팅. 운영자도 모니터링/참여 가능
- 🧪 **테스트 모드** (PIN: `0000`) — 모든 화면을 mock 데이터로 미리보기
- 📡 **멀티 디바이스 동기화** — `localStorage` 또는 Firebase 어댑터 선택 가능
- 🚀 **GitHub Pages 자동 배포** — main 푸시 시 GitHub Actions가 자동 빌드/배포

---

## 🚀 빠른 시작

### 1) 로컬 개발

```bash
# 의존성 설치
npm install

# 개발 서버 (http://localhost:5173)
npm run dev

# 프로덕션 빌드
npm run build

# 빌드 결과물 미리보기
npm run preview
```

### 2) PIN 코드

| 역할 | PIN |
|------|-----|
| 플레이어 입장 | `1004` |
| 운영자 입장 | `4001` |
| 테스트 모드 | `0000` |

---

## 🏗️ 프로젝트 구조

```
deep-network/
├── .github/workflows/deploy.yml    # GitHub Pages 자동 배포
├── public/                          # (정적 자산이 필요할 경우)
├── src/
│   ├── App.jsx                      # 메인 라우터
│   ├── main.jsx                     # React 진입점
│   ├── index.css                    # Tailwind + 글로벌 스타일
│   │
│   ├── config/
│   │   ├── constants.js             # PIN, 스토리지 키, 기본값, 라운드 수
│   │   ├── roles.js                 # 직업 정의 (이름, 능력, 색상 토큰)
│   │   └── rounds.js                # 라운드별 내러티브
│   │
│   ├── lib/
│   │   ├── storage.js               # 스토리지 추상화 (어댑터 선택)
│   │   ├── utils.js                 # 헬퍼 (id, 시간, 투표 집계 등)
│   │   ├── mockData.js              # 테스트 모드용 mock 데이터
│   │   └── adapters/
│   │       ├── localStorage.js      # 로컬 스토리지 어댑터 (기본)
│   │       └── firebase.js          # Firebase Realtime Database 어댑터
│   │
│   ├── hooks/
│   │   ├── useGameState.js          # 공유 상태 폴링
│   │   ├── useGameActions.js        # 액션 핸들러 (게임 시작, 투표 등)
│   │   └── useCountdown.js          # 타이머 카운트다운
│   │
│   └── components/
│       ├── common/                  # 재사용 (BackgroundFX, TimerDisplay, StatCard…)
│       ├── auth/                    # SplashScreen, PinScreen, NameEntryScreen
│       ├── player/                  # PlayerScreen + 하위 (Lobby, Game, Voting, Header, MafiaChat, RoleReveal)
│       ├── admin/                   # AdminScreen + 5개 탭 (Dashboard, Config, Roles, Chat, Control)
│       ├── results/                 # ResultsView (승리 판정, 직업 공개, 표 집계)
│       └── test/                    # TestMenu, TestPreview (테스트 모드)
│
├── .env.example                     # 환경변수 템플릿
├── .eslintrc.js
├── .gitignore
├── index.html
├── package.json
├── postcss.config.js
├── tailwind.config.js
├── vite.config.js
└── LICENSE
```

---

## 💾 스토리지 어댑터

게임은 두 종류의 데이터를 저장합니다:

- **공유 (shared)** — 모든 기기 간 동기화: 게임 상태, 플레이어, 역할, 채팅, 투표, 타이머
- **개인 (personal)** — 기기별: 내 ID, 내 인증 역할, 내 닉네임

### 어댑터 선택

`.env` 파일에서 `VITE_STORAGE_ADAPTER`로 어댑터를 선택합니다:

#### `localStorage` (기본값)

같은 브라우저의 탭들끼리만 동기화됩니다. 개발용/단일 디바이스 데모용으로 적합합니다.

```env
VITE_STORAGE_ADAPTER=localStorage
```

#### `firebase` — 진짜 멀티 디바이스용

서로 다른 휴대폰에서 실시간 동기화를 하려면 Firebase Realtime Database를 사용하세요.

```env
VITE_STORAGE_ADAPTER=firebase
VITE_FIREBASE_API_KEY=...
VITE_FIREBASE_AUTH_DOMAIN=...
VITE_FIREBASE_DATABASE_URL=...
VITE_FIREBASE_PROJECT_ID=...
VITE_FIREBASE_APP_ID=...
VITE_FIREBASE_ROOM=deep-network    # 선택사항: 같은 프로젝트에서 여러 게임 운영 시
```

**Firebase 설정 단계:**

1. [Firebase Console](https://console.firebase.google.com)에서 프로젝트 생성
2. **웹 앱 추가** → 설정 값을 `.env`에 복사
3. **Build → Realtime Database**에서 데이터베이스 생성 (개발 시 테스트 모드로 시작)
4. `npm install firebase`로 패키지 설치
5. `VITE_STORAGE_ADAPTER=firebase`로 변경 후 빌드

> Firebase 패키지는 lazy-load됩니다. localStorage 어댑터를 쓰는 사용자는 Firebase 코드를 다운로드하지 않습니다.

### 새 어댑터 추가

`src/lib/adapters/<name>.js`에 다음 인터페이스를 구현하세요:

```js
export function createMyAdapter() {
  return {
    async get(key, shared)        { /* return string | null */ },
    async set(key, value, shared) { /* persist */ },
    async delete(key, shared)     { /* remove */ },
  };
}
```

그리고 `src/lib/storage.js`의 `getAdapter()` switch에 추가하면 됩니다.

---

## 🚢 GitHub Pages 배포

### 자동 배포 설정 (1회)

1. 저장소를 GitHub에 푸시
2. **Settings → Pages → Build and deployment → Source**를 `GitHub Actions`로 설정
3. (Firebase 사용 시) **Settings → Secrets and variables → Actions**에 `VITE_FIREBASE_*` 시크릿 추가
4. (Firebase 사용 시) **Variables** 탭에서 `VITE_STORAGE_ADAPTER=firebase` 추가
5. `main` 브랜치에 푸시하면 자동 빌드 → 배포

배포 URL: `https://<username>.github.io/<repo-name>/`

### 커스텀 도메인 / 루트 배포

`/` 경로에서 서비스하려면 워크플로우의 `VITE_BASE_PATH`를 `/`로 변경하세요.

```yaml
env:
  VITE_BASE_PATH: /
```

---

## 🎮 게임 플로우

```
[대기실 LOBBY]
  ↓ 운영자가 게임 시작 (직업 무작위 배정)
[라운드 1-4 PLAYING]
  - 운영자가 라운드 진행, 타이머 자동 시작
  - 마피아끼리 비밀 채팅
  ↓ 운영자가 라운드 4 이후 진행
[투표 VOTING]
  - 각자 잠입자로 의심되는 N명 선택 (N = 마피아 수)
  - 정치인은 ×2 가중치
  ↓ 운영자가 결과 발표
[결과 RESULTS]
  - 표 집계 결과로 상위 N명 처형
  - 모든 마피아 처형 → 시민 승리
  - 마피아 1명이라도 살아남음 → 마피아 승리
  ↓ 운영자가 새 게임 시작
[대기실 LOBBY]
```

---

## 🧪 테스트 모드

PIN `0000`을 입력하면 mock 데이터로 모든 화면을 미리볼 수 있습니다:

- **운영자 화면** — 5개 탭 모두 (대시보드/설정/직업/채팅/진행)
- **6가지 직업 화면** — 각 직업이 보는 게임 화면
- **상단 PHASE 스위처** — 대기/진행/투표/결과 단계 즉시 전환
- **🎭 ROLE CARD** — 신분 카드 공개 화면 다시 보기

테스트 모드는 실제 게임 상태에 영향을 주지 않습니다.

---

## 🛠️ 기술 스택

- [Vite](https://vitejs.dev) — 빌드 시스템
- [React 18](https://react.dev) — UI
- [Tailwind CSS 3](https://tailwindcss.com) — 스타일링
- [Lucide React](https://lucide.dev) — 아이콘
- (선택) [Firebase Realtime Database](https://firebase.google.com/docs/database) — 실시간 멀티 디바이스 동기화

---

## 📜 라이센스

MIT — 자세한 내용은 [LICENSE](./LICENSE) 참조.
