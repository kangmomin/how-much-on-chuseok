import { useState } from 'react';
import './InputForm.css';

function InputForm({ onSubmit }) {
  const [amount, setAmount] = useState('');
  const [age, setAge] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!amount || !age) {
      alert('모든 항목을 입력해주세요.');
      return;
    }

    const amountNum = parseInt(amount);
    const ageNum = parseInt(age);

    if (amountNum <= 0 || ageNum <= 0) {
      alert('올바른 값을 입력해주세요.');
      return;
    }

    onSubmit(amountNum, ageNum);
  };

  return (
    <div className="input-container">
      <div className="input-content">
        <h2 className="input-title">정보를 입력해주세요</h2>
        <form onSubmit={handleSubmit}>
          <div className="input-group">
            <label htmlFor="amount">추석 용돈 (원)</label>
            <input
              type="number"
              id="amount"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              placeholder="예: 50000"
              min="0"
            />
          </div>
          <div className="input-group">
            <label htmlFor="age">나이</label>
            <input
              type="number"
              id="age"
              value={age}
              onChange={(e) => setAge(e.target.value)}
              placeholder="예: 20"
              min="0"
            />
          </div>
          <button type="submit" className="submit-button">
            확인
          </button>
        </form>
      </div>
    </div>
  );
}

export default InputForm;
