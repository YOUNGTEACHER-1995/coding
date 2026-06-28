import React, { useState, useEffect } from 'react';

const Scene3Fullstack = () => {
  const [step, setStep] = useState(0);
  const [inputText, setInputText] = useState('');

  const [blueScore, setBlueScore] = useState(0);
  const [whiteScore, setWhiteScore] = useState(0);
  const [records, setRecords] = useState([]);
  const [showSuccessToast, setShowSuccessToast] = useState(false);

  const [centralQ, setCentralQ] = useState({ text: '9 + 8 = ?', ans: 17, options: [16, 17, 18, 19] });
  
  const [bluePop, setBluePop] = useState(false);
  const [whitePop, setWhitePop] = useState(false);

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
    if (team === 'blue') {
      setBlueScore(prev => prev + 10);
      setBluePop(true);
      setTimeout(() => setBluePop(false), 300);
    } else {
      setWhiteScore(prev => prev + 10);
      setWhitePop(true);
      setTimeout(() => setWhitePop(false), 300);
    }
    generateNextQuestion();
  };

  const createConfetti = () => {
    for (let i = 0; i < 50; i++) {
      let particle = document.createElement('div');
      particle.className = 'particle';
      particle.style.background = ['#ff0000', '#00ff00', '#0000ff', '#ffff00', '#ff00ff'][Math.floor(Math.random() * 5)];
      particle.style.width = '10px';
      particle.style.height = '10px';
      particle.style.left = '50%';
      particle.style.top = '80%';
      particle.style.setProperty('--tx', `${(Math.random() - 0.5) * 500}px`);
      particle.style.setProperty('--ty', `${-Math.random() * 500}px`);
      document.body.appendChild(particle);
      setTimeout(() => particle.remove(), 1000);
    }
  };

  const handleSaveScore = () => {
    if (blueScore === 0 && whiteScore === 0) return;

    // Save to records
    setRecords(prev => [
      { id: Date.now(), blue: blueScore, white: whiteScore },
      ...prev
    ]);

    // Show toast and confetti
    setShowSuccessToast(true);
    createConfetti();
    setTimeout(() => setShowSuccessToast(false), 2000);

    // Reset current score
    setBlueScore(0);
    setWhiteScore(0);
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
        <h2>서버와 데이터베이스를 연동하는 중...</h2>
      </div>
    );
  }

  return (
    <div className="scene-container">
      <div className={`success-toast ${showSuccessToast ? 'show' : ''}`}>🎉 DB 기록 완료! 점수가 안전하게 저장되었습니다!</div>
      
      <div className="game-layout">
        
        {/* Left: Blue Team */}
        <div className="side-col blue-team">
          <div className="team-header">
            <div className="team-icon">🐉</div>
            <div className="team-name">청룡팀</div>
          </div>
          <div className={`score ${bluePop ? 'pop' : ''}`}>{blueScore}</div>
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
          <div className={`score ${whitePop ? 'pop' : ''}`}>{whiteScore}</div>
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

      {/* Record Panel */}
      <div className="record-panel">
        <div className="record-title">데이터베이스 누적 기록</div>
        {records.length === 0 ? (
          <div style={{ color: '#888', textAlign: 'center', padding: '20px 0' }}>저장된 기록이 없습니다.</div>
        ) : (
          records.map((r, i) => (
            <div className={`record-item ${r.blue > r.white ? 'blue' : r.white > r.blue ? 'white' : ''}`} key={r.id}>
              <span>#{records.length - i} 라운드</span>
              <span>청 {r.blue} : {r.white} 백</span>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default Scene3Fullstack;
