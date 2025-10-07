# 추석 용돈 비교 서비스

내 추석 용돈이 상위 몇 %인지 확인하는 웹 애플리케이션

## 프로젝트 구조

```
/backend          - Express.js 백엔드 서버
  /src
    server.js     - API 서버
    database.js   - SQLite 데이터베이스
  package.json

/frontend         - React 프론트엔드
  /src
    /components
      IntroPage.jsx
      InputForm.jsx
      ResultPage.jsx
    App.jsx
    main.jsx
  package.json
```

## 실행 방법

### 옵션 1: Docker로 실행 (권장)

**한 번에 실행:**
```bash
docker-compose up -d
```

- 프론트엔드: http://localhost
- 백엔드 API: 외부 접근 불가 (프론트엔드를 통해서만 접근)

**중지:**
```bash
docker-compose down
```

**로그 확인:**
```bash
docker-compose logs -f
```

**재빌드 (코드 수정 후):**
```bash
docker-compose up -d --build
```

### 옵션 2: 로컬에서 실행

#### 1. 환경 변수 설정

**백엔드:**
```bash
cd backend
cp .env.example .env
# .env 파일에서 PORT 설정 (기본값: 3001)
```

**프론트엔드:**
```bash
cd frontend
cp .env.example .env
# .env 파일에서 VITE_API_URL 설정 (기본값: http://localhost:3001)
```

#### 2. 백엔드 실행

```bash
cd backend
npm install
npm start
```

백엔드 서버는 기본적으로 http://localhost:3001 에서 실행됩니다.

#### 3. 프론트엔드 실행

```bash
cd frontend
npm install
npm run dev
```

프론트엔드는 http://localhost:3000 에서 실행됩니다.

## 배포 시 환경 변수

### 백엔드
- `PORT`: 서버 포트 (예: 8080, 3000 등)

### 프론트엔드
- `VITE_API_URL`: 백엔드 API URL (예: https://api.yourdomain.com)

**배포 예시:**
```bash
# 백엔드 (예: Heroku, AWS, DigitalOcean)
PORT=8080 npm start

# 프론트엔드 빌드 전 설정
VITE_API_URL=https://api.yourdomain.com npm run build
```

## 기능

1. **인트로 페이지**: "내 추석 용돈은 상위 몇 % 일까?" 메시지
2. **입력 폼**: 금액과 나이 입력
3. **결과 페이지**:
   - 금액 기준 백분위
   - 나이 기준 백분위
   - 금액/나이 분포 그래프
   - 전체 통계 정보

## Docker 아키텍처

### 보안 구조
- **백엔드**: 외부 포트 노출 없음 (내부 네트워크에서만 접근 가능)
- **프론트엔드**: Nginx가 `/api/*` 요청을 백엔드로 프록시
- **클라이언트**: 프론트엔드(http://localhost)만 접근 가능

### 네트워크 흐름
```
Client → Frontend(Nginx:80) → Backend(내부:3001)
                ↓ (프록시)
         http://localhost/api/* → http://backend:3001/api/*
```

### 개별 컨테이너 빌드 (테스트용)

**주의**: 개별 빌드 시에는 백엔드가 외부에 노출됩니다. 프로덕션에서는 `docker-compose`를 사용하세요.

**백엔드:**
```bash
cd backend
docker build -t allowance-backend .
docker run -p 3001:3001 allowance-backend
```

**프론트엔드:**
```bash
cd frontend
docker build -t allowance-frontend --build-arg VITE_API_URL=/api .
docker run -p 80:80 allowance-frontend
```

### 프로덕션 서버 배포

#### 1. Docker Hub에 이미지 푸시

**Windows:**
```bash
# Docker Hub 로그인
docker login

# 이미지 빌드 및 푸시
.\build-and-push.bat
```

**Linux/Mac:**
```bash
# Docker Hub 로그인
docker login

# 이미지 빌드 및 푸시
chmod +x build-and-push.sh
./build-and-push.sh
```

#### 2. 서버에서 실행

```bash
# docker-compose.prod.yml 파일을 서버로 복사
scp docker-compose.prod.yml user@server:/path/to/app/

# 서버에서 실행
ssh user@server
cd /path/to/app
docker-compose -f docker-compose.prod.yml pull
docker-compose -f docker-compose.prod.yml up -d
```

#### 3. HTTPS 설정 (선택)

리버스 프록시(Nginx/Caddy)를 앞단에 배치:

**Nginx 예시:**
```nginx
server {
    listen 80;
    server_name yourdomain.com;

    location / {
        proxy_pass http://localhost:80;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
    }
}
```

## 기술 스택

- **백엔드**: Node.js, Express, SQLite (better-sqlite3)
- **프론트엔드**: React, Vite, Chart.js
- **스타일**: CSS (Glassmorphism 디자인)
- **컨테이너**: Docker, Docker Compose
