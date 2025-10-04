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

### 1. 백엔드 실행

```bash
cd backend
npm install
npm start
```

백엔드 서버는 http://localhost:3001 에서 실행됩니다.

### 2. 프론트엔드 실행

```bash
cd frontend
npm install
npm run dev
```

프론트엔드는 http://localhost:3000 에서 실행됩니다.

## 기능

1. **인트로 페이지**: "내 추석 용돈은 상위 몇 % 일까?" 메시지
2. **입력 폼**: 금액과 나이 입력
3. **결과 페이지**:
   - 금액 기준 백분위
   - 나이 기준 백분위
   - 금액/나이 분포 그래프
   - 전체 통계 정보

## 기술 스택

- **백엔드**: Node.js, Express, SQLite (better-sqlite3)
- **프론트엔드**: React, Vite, Chart.js
- **스타일**: CSS (Glassmorphism 디자인)
