import React, { useState, useEffect } from 'react';

const Scene1Broken = () => {
  const [step, setStep] = useState(0);
  const [inputText, setInputText] = useState('');

  const handleSend = (e) => {
    e?.preventDefault();
    if (inputText.trim() !== '') {
      setStep(1);
    }
  };

  useEffect(() => {
    if (step === 1) {
      const timer = setTimeout(() => setStep(2), 1500);
      return () => clearTimeout(timer);
    }
  }, [step]);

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
        <h2>코드를 생성하는 중...</h2>
      </div>
    );
  }

  return (
    <div className="broken-ui">
      <h1 className="broken-title">수.학.퀴.즈</h1>
      <p className="broken-q">ㅁㅜㄴㅈㅔ: 7 + 5 = ?</p>
      <button className="broken-btn" style={{ top: '100px', left: '50px' }}>11</button>
      <button className="broken-btn" style={{ top: '400px', right: '100px', background: 'green' }}>12</button>
      <button className="broken-btn" style={{ bottom: '-20px', left: '40%' }}>13</button>
    </div>
  );
};

export default Scene1Broken;
