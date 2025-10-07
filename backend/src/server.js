import express from 'express';
import cors from 'cors';
import cookieParser from 'cookie-parser';
import {
  addAllowance,
  getAmountPercentile,
  getAgePercentile,
  getAmountDistribution,
  getAgeDistribution,
  getStats
} from './database.js';

const app = express();
const PORT = process.env.PORT || 3001;

app.use(cors({
  origin: true,
  credentials: true
}));
app.use(express.json());
app.use(cookieParser());

// 용돈 데이터 제출
app.post('/api/allowance', (req, res) => {
  try {
    const { amount, age } = req.body;

    // 쿠키로 중복 제출 확인
    if (req.cookies.submitted) {
      return res.status(400).json({ error: '이미 참여하셨습니다. 한 번만 참여 가능합니다.' });
    }

    // 기본 검증
    if (!amount || !age || amount <= 0 || age <= 0) {
      return res.status(400).json({ error: '유효한 금액과 나이를 입력해주세요.' });
    }

    // 숫자 타입 검증
    const amountNum = Number(amount);
    const ageNum = Number(age);

    if (!Number.isInteger(amountNum) || !Number.isInteger(ageNum)) {
      return res.status(400).json({ error: '정수만 입력 가능합니다.' });
    }

    // 금액 범위 검증 (1,000원 ~ 10,000,000원)
    if (amountNum < 1000 || amountNum > 10000000) {
      return res.status(400).json({ error: '금액은 1,000원에서 10,000,000원 사이여야 합니다.' });
    }

    // 나이 범위 검증 (5세 ~ 35세)
    if (ageNum < 5 || ageNum > 35) {
      return res.status(400).json({ error: '나이는 5세에서 35세 사이여야 합니다.' });
    }

    addAllowance(amountNum, ageNum);

    const amountPercentile = getAmountPercentile(amountNum);
    const agePercentile = getAgePercentile(ageNum);
    const amountDist = getAmountDistribution();
    const ageDist = getAgeDistribution();
    const stats = getStats();

    // 쿠키 설정 (30일 유효)
    res.cookie('submitted', 'true', {
      maxAge: 30 * 24 * 60 * 60 * 1000, // 30일
      httpOnly: true,
      sameSite: 'lax',
      secure: process.env.NODE_ENV === 'production'
    });

    res.json({
      success: true,
      percentiles: {
        amount: amountPercentile,
        age: agePercentile
      },
      distributions: {
        amount: amountDist,
        age: ageDist
      },
      stats
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: '서버 오류가 발생했습니다.' });
  }
});

// 전체 통계 조회
app.get('/api/stats', (req, res) => {
  try {
    const stats = getStats();
    res.json(stats);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: '서버 오류가 발생했습니다.' });
  }
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
