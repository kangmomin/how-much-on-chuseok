import { Chart as ChartJS, CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend } from 'chart.js';
import { Bar } from 'react-chartjs-2';
import './ResultPage.css';

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);

function ResultPage({ data, onReset }) {
  if (!data) return null;

  const { percentiles, distributions, stats } = data;

  // 금액을 한국 단위로 변환하는 함수
  const formatKoreanAmount = (amount) => {
    if (amount >= 100000000) {
      return `${(amount / 100000000).toFixed(1)}억`;
    } else if (amount >= 10000) {
      return `${(amount / 10000).toFixed(0)}만`;
    } else if (amount >= 1000) {
      return `${(amount / 1000).toFixed(0)}천`;
    }
    return `${amount}`;
  };

  // 금액 분포 차트 데이터
  const amountChartData = {
    labels: distributions.amount.map(d => formatKoreanAmount(d.range_start)),
    datasets: [{
      label: '인원 수',
      data: distributions.amount.map(d => d.count),
      backgroundColor: 'rgba(255, 255, 255, 0.7)',
      borderColor: 'rgba(255, 255, 255, 1)',
      borderWidth: 2,
    }]
  };

  // 나이 분포 차트 데이터
  const ageChartData = {
    labels: distributions.age.map(d => `${d.age}세`),
    datasets: [{
      label: '인원 수',
      data: distributions.age.map(d => d.count),
      backgroundColor: 'rgba(255, 255, 255, 0.7)',
      borderColor: 'rgba(255, 255, 255, 1)',
      borderWidth: 2,
    }]
  };

  const chartOptions = {
    responsive: true,
    plugins: {
      legend: {
        display: false,
      },
      title: {
        display: false,
      },
    },
    scales: {
      y: {
        ticks: { color: 'white' },
        grid: { color: 'rgba(255, 255, 255, 0.1)' }
      },
      x: {
        ticks: { color: 'white' },
        grid: { color: 'rgba(255, 255, 255, 0.1)' }
      }
    }
  };

  return (
    <div className="result-container">
      <div className="result-content">
        <h2 className="result-title">결과</h2>

        <div className="percentile-section">
          <div className="percentile-card">
            <h3>용돈 순위</h3>
            <div className="percentile-value">상위 {100 - percentiles.amount}%</div>
            <p className="percentile-desc">당신의 용돈은 상위 {100 - percentiles.amount}%입니다</p>
          </div>
          <div className="percentile-card">
            <h3>나이 순위</h3>
            <div className="percentile-value">상위 {100 - percentiles.age}%</div>
            <p className="percentile-desc">당신의 나이는 상위 {100 - percentiles.age}%입니다</p>
          </div>
        </div>

        <div className="stats-section">
          <h3>전체 통계</h3>
          <p>평균 용돈: {stats.avg_amount?.toLocaleString() || 0}원</p>
          <p>평균 나이: {stats.avg_age?.toFixed(1) || 0}세</p>
          <p>총 참여자: {stats.total_count}명</p>
        </div>

        <div className="chart-section">
          <div className="chart-container">
            <h3>용돈 분포</h3>
            <Bar data={amountChartData} options={chartOptions} />
          </div>
          <div className="chart-container">
            <h3>나이 분포</h3>
            <Bar data={ageChartData} options={chartOptions} />
          </div>
        </div>

        <button className="reset-button" onClick={onReset}>
          다시 하기
        </button>
      </div>
    </div>
  );
}

export default ResultPage;
