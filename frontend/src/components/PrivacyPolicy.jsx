import './PrivacyPolicy.css';

function PrivacyPolicy({ onClose }) {
  return (
    <div className="privacy-overlay" onClick={onClose}>
      <div className="privacy-content" onClick={(e) => e.stopPropagation()}>
        <h2>개인정보 처리방침</h2>

        <section>
          <h3>1. 수집하는 개인정보 항목</h3>
          <p>본 서비스는 통계 분석을 위해 다음의 정보를 수집합니다:</p>
          <ul>
            <li>추석 용돈 금액</li>
            <li>나이</li>
            <li>쿠키 (중복 참여 방지 목적)</li>
          </ul>
        </section>

        <section>
          <h3>2. 개인정보의 수집 및 이용 목적</h3>
          <ul>
            <li>용돈 금액 및 나이별 통계 분석</li>
            <li>백분위 계산 및 분포도 제공</li>
            <li>서비스 개선 및 품질 향상</li>
          </ul>
        </section>

        <section>
          <h3>3. 개인정보의 보유 및 이용 기간</h3>
          <p>수집된 정보는 서비스 제공 목적으로 영구 보관되며, 개인을 식별할 수 있는 정보는 수집하지 않습니다.</p>
        </section>

        <section>
          <h3>4. 개인정보의 제3자 제공</h3>
          <p>본 서비스는 수집된 정보를 제3자에게 제공하지 않습니다.</p>
        </section>

        <section>
          <h3>5. 이용자의 권리</h3>
          <p>이용자는 언제든지 개인정보 수집에 대한 동의를 거부할 수 있습니다. 다만, 동의를 거부할 경우 서비스 이용이 제한됩니다.</p>
        </section>

        <section>
          <h3>6. 쿠키의 사용</h3>
          <p>본 서비스는 중복 참여 방지를 위해 쿠키를 사용합니다:</p>
          <ul>
            <li>쿠키명: submitted</li>
            <li>유효기간: 30일</li>
            <li>목적: 한 사용자당 1회 참여 제한</li>
            <li>쿠키 거부 시 서비스 이용이 제한될 수 있습니다</li>
          </ul>
        </section>

        <section>
          <h3>7. 만 14세 미만 아동의 개인정보 보호</h3>
          <p>본 서비스는 만 14세 미만 아동의 개인정보를 수집하지 않으며, 만 14세 미만 아동이 서비스를 이용할 경우 법정대리인의 동의가 필요합니다.</p>
        </section>

        <button className="close-button" onClick={onClose}>
          닫기
        </button>
      </div>
    </div>
  );
}

export default PrivacyPolicy;
