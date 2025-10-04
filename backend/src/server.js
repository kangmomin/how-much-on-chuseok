import express from 'express';
import cors from 'cors';
import {
  addAllowance,
  getAmountPercentile,
  getAgePercentile,
  getAmountDistribution,
  getAgeDistribution,
  getStats
} from './database.js';

const app = express();
const PORT = 3001;

app.use(cors());
app.use(express.json());

// 용돈 데이터 제출
app.post('/api/allowance', (req, res) => {
  try {
    const { amount, age } = req.body;

    if (!amount || !age || amount <= 0 || age <= 0) {
      return res.status(400).json({ error: '유효한 금액과 나이를 입력해주세요.' });
    }

    addAllowance(amount, age);

    const amountPercentile = getAmountPercentile(amount);
    const agePercentile = getAgePercentile(age);
    const amountDist = getAmountDistribution();
    const ageDist = getAgeDistribution();
    const stats = getStats();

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
