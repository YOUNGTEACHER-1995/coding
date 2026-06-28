import React, { useState, useEffect } from 'react';

const Scene2Frontend = () => {
  const [step, setStep] = useState(0);
  const [inputText, setInputText] = useState('');

  const [blueScore, setBlueScore] = useState(0);
  const [whiteScore, setWhiteScore] = useState(0);
  const [showError, setShowError] = useState(false);
  const [sirenActive, setSirenActive] = useState(false);
  
  const [centralQ, setCentralQ] = useState({ text: '9 + 8 = ?', ans: 17, options: [16, 17, 18, 19] });

  const handleSend = (e) => {
    e?.preventDefault();
    if (inputText.trim() !== '') setStep(1);
  };

  useEffect(() => {
    if (step === 1) {
      const timer = setTimeout(() => setStep(2), 1500);
      return () => clearTimeout(timer);
    }
  }, [step]);

  const generateNextQuestion = () => {
    let a = Math.floor(Math.random() * 10) + 1;
    let b = Math.floor(Math.random() * 10) + 1;
    let operator = Math.random() > 0.5 ? '+' : '-';
    if (operator === '-' && a < b) { let temp = a; a = b; b = temp; }
    let ans = operator === '+' ? a + b : a - b;
    
    let options = new Set([ans]);
    while(options.size < 4) {
      let fake = ans + Math.floor(Math.random() * 9) - 4;
      if (fake !== ans && fake >= 0) options.add(fake);
    }
    let optsArray = Array.from(options).sort(() => Math.random() - 0.5);
    
    setCentralQ({ text: `${a} ${operator} ${b} = ?`, ans, options: optsArray });
  };

  const answerQuestion = (team, isCorrect) => {
    if (!isCorrect) return;
    if (team === 'blue') setBlueScore(prev => prev + 10);
    else setWhiteScore(prev => prev + 10);
    generateNextQuestion();
  };

  const handleSaveScore = () => {
    setSirenActive(true);
    setShowError(true);
    
    setTimeout(() => {
      setBlueScore(0);
      setWhiteScore(0);
    }, 500);

    setTimeout(() => {
      setSirenActive(false);
      setShowError(false);
    }, 4000);
  };

  if (step === 0) {
    return (
      <div className="ai-search-container">
        <div className="ai-search-title">무엇을 도와드릴까요?</div>
        <form className="ai-search-box" onSubmit={handleSend}>
          <span className="ai-search-icon">✨</span>
          <input 
            type="text" 
            className="ai-search-input"
            placeholder="AI에게 물어보기"
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            autoFocus
          />
          <button type="submit" className="ai-search-btn">🚀</button>
        </form>
      </div>
    );
  }

  if (step === 1) {
    return (
      <div className="loading-container">
        <div className="spinner"></div>
        <h2>프론트엔드 UI를 렌더링하는 중...</h2>
      </div>
    );
  }

  return (
    <div className={`scene-container ${sirenActive ? 'error-siren' : ''}`}>
      <div className="game-layout">
        
        {/* Left: Blue Team */}
        <div className="side-col blue-team">
          <div className="team-header">
            <div className="team-icon">🐉</div>
            <div className="team-name">청룡팀</div>
          </div>
          <div className="score">{blueScore}</div>
          <div className="answers grid-layout">
            {centralQ.options.map((opt, i) => (
              <button key={i} onClick={() => answerQuestion('blue', opt === centralQ.ans)}>
                {opt}
              </button>
            ))}
          </div>
        </div>

        {/* Center: Question */}
        <div className="center-col">
          <div className="header">수학 퀴즈 대항전</div>
          <div className="central-quiz-box">
            {centralQ.text}
          </div>
        </div>

        {/* Right: White Team */}
        <div className="side-col white-tiger-team">
          <div className="team-header">
            <div className="team-icon">🐯</div>
            <div className="team-name">백호팀</div>
          </div>
          <div className="score">{whiteScore}</div>
          <div className="answers grid-layout">
            {centralQ.options.map((opt, i) => (
              <button key={i} onClick={() => answerQuestion('white', opt === centralQ.ans)}>
                {opt}
              </button>
            ))}
          </div>
        </div>

      </div>

      <div className="save-btn-container">
        <button className="save-btn" onClick={handleSaveScore}>점수 저장하기</button>
      </div>

      {showError && (
        <div className="error-popup">
          ⚠️ 404 Error ⚠️
          <span>데이터베이스 연결 실패 (백엔드 없음)</span>
        </div>
      )}
    </div>
  );
};

export default Scene2Frontend;
