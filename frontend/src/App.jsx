import { useState } from 'react';
import IntroPage from './components/IntroPage';
import InputForm from './components/InputForm';
import ResultPage from './components/ResultPage';
import './App.css';

function App() {
  const [step, setStep] = useState('intro'); // intro, input, result
  const [result, setResult] = useState(null);

  const handleStart = () => {
    setStep('input');
  };

  const handleSubmit = async (amount, age) => {
    try {
      const response = await fetch('http://localhost:3001/api/allowance', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ amount, age }),
      });

      const data = await response.json();
      setResult(data);
      setStep('result');
    } catch (error) {
      console.error('Error:', error);
      alert('데이터 전송 중 오류가 발생했습니다.');
    }
  };

  const handleReset = () => {
    setStep('intro');
    setResult(null);
  };

  return (
    <div className="app">
      {step === 'intro' && <IntroPage onStart={handleStart} />}
      {step === 'input' && <InputForm onSubmit={handleSubmit} />}
      {step === 'result' && <ResultPage data={result} onReset={handleReset} />}
    </div>
  );
}

export default App;
