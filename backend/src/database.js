import Database from 'better-sqlite3';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const db = new Database(join(__dirname, '../allowance.db'));

// 테이블 생성
db.exec(`
  CREATE TABLE IF NOT EXISTS allowances (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    amount INTEGER NOT NULL,
    age INTEGER NOT NULL,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  )
`);

// 데이터 추가
export const addAllowance = (amount, age) => {
  const stmt = db.prepare('INSERT INTO allowances (amount, age) VALUES (?, ?)');
  return stmt.run(amount, age);
};

// 금액 기준 백분위 계산
export const getAmountPercentile = (amount) => {
  const total = db.prepare('SELECT COUNT(*) as count FROM allowances').get();
  const lower = db.prepare('SELECT COUNT(*) as count FROM allowances WHERE amount < ?').get(amount);

  if (total.count === 0) return 50;
  return Math.round((lower.count / total.count) * 100);
};

// 나이 기준 백분위 계산
export const getAgePercentile = (age) => {
  const total = db.prepare('SELECT COUNT(*) as count FROM allowances').get();
  const lower = db.prepare('SELECT COUNT(*) as count FROM allowances WHERE age < ?').get(age);

  if (total.count === 0) return 50;
  return Math.round((lower.count / total.count) * 100);
};

// 금액 분포 데이터 (히스토그램용)
export const getAmountDistribution = () => {
  return db.prepare(`
    SELECT
      CAST(amount/10000 AS INTEGER)*10000 as range_start,
      COUNT(*) as count
    FROM allowances
    GROUP BY range_start
    ORDER BY range_start
  `).all();
};

// 나이별 분포 데이터
export const getAgeDistribution = () => {
  return db.prepare(`
    SELECT age, COUNT(*) as count
    FROM allowances
    GROUP BY age
    ORDER BY age
  `).all();
};

// 통계 데이터
export const getStats = () => {
  return db.prepare(`
    SELECT
      AVG(amount) as avg_amount,
      MIN(amount) as min_amount,
      MAX(amount) as max_amount,
      AVG(age) as avg_age,
      COUNT(*) as total_count
    FROM allowances
  `).get();
};

export default db;
