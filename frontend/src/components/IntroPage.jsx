import './IntroPage.css';

function IntroPage({ onStart }) {
  return (
    <div className="intro-container">
      <div className="intro-content">
        <h1 className="intro-title">내 추석 용돈은</h1>
        <h2 className="intro-subtitle">상위 몇 % 일까?</h2>
        <p className="intro-description">
          다른 사람들과 비교해보세요!
        </p>
        <button className="start-button" onClick={onStart}>
          시작하기
        </button>
      </div>
    </div>
  );
}

export default IntroPage;
