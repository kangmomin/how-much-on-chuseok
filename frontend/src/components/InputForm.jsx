import { useState } from 'react';
import PrivacyPolicy from './PrivacyPolicy';
import './InputForm.css';

function InputForm({ onSubmit }) {
  const [amount, setAmount] = useState('');
  const [age, setAge] = useState('');
  const [agreed, setAgreed] = useState(false);
  const [showPrivacy, setShowPrivacy] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!amount || !age) {
      alert('모든 항목을 입력해주세요.');
      return;
    }

    if (!agreed) {
      alert('개인정보 수집·이용에 동의해주세요.');
      return;
    }

    const amountNum = parseInt(amount);
    const ageNum = parseInt(age);

    // 숫자 검증
    if (isNaN(amountNum) || isNaN(ageNum)) {
      alert('숫자만 입력해주세요.');
      return;
    }

    // 금액 범위 검증
    if (amountNum < 1000) {
      alert('금액은 최소 1,000원 이상이어야 합니다.');
      return;
    }
    if (amountNum > 10000000) {
      alert('금액은 최대 10,000,000원 이하여야 합니다.');
      return;
    }

    // 나이 범위 검증
    if (ageNum < 5) {
      alert('나이는 최소 5세 이상이어야 합니다.');
      return;
    }
    if (ageNum > 35) {
      alert('나이는 최대 35세 이하여야 합니다.');
      return;
    }

    onSubmit(amountNum, ageNum);
  };

  return (
    <div className="input-container">
      <div className="input-content">
        <h2 className="input-title">정보를 입력해주세요</h2>
        <p className="info-notice">
          서비스 제공을 위해 아래 정보가 통계 목적으로 수집됩니다.
        </p>
        <form onSubmit={handleSubmit}>
          <div className="input-group">
            <label htmlFor="amount">추석 용돈 (원)</label>
            <input
              type="number"
              id="amount"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              placeholder="예: 50000"
              min="1000"
              max="10000000"
              step="1000"
            />
            <small className="input-hint">1,000원 ~ 10,000,000원</small>
          </div>
          <div className="input-group">
            <label htmlFor="age">나이</label>
            <input
              type="number"
              id="age"
              value={age}
              onChange={(e) => setAge(e.target.value)}
              placeholder="예: 20"
              min="5"
              max="35"
            />
            <small className="input-hint">5세 ~ 35세</small>
          </div>
          <div className="checkbox-group">
            <label className="checkbox-label">
              <input
                type="checkbox"
                checked={agreed}
                onChange={(e) => setAgreed(e.target.checked)}
              />
              <span>(필수) 개인정보 수집·이용에 동의합니다</span>
            </label>
            <p className="age-notice">
              ※ 만 14세 미만 아동의 경우, 법정대리인의 동의가 필요합니다. 만 14세 이상 사용자만 참여해주세요.
            </p>
          </div>
          <button type="submit" className="submit-button">
            확인
          </button>
        </form>
        <div className="footer-links">
          <button
            type="button"
            className="privacy-link"
            onClick={() => setShowPrivacy(true)}
          >
            개인정보 처리방침
          </button>
        </div>
      </div>
      {showPrivacy && <PrivacyPolicy onClose={() => setShowPrivacy(false)} />}
    </div>
  );
}

export default InputForm;
