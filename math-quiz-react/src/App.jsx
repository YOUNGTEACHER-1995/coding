import React, { useState } from 'react';
import Scene1Broken from './components/Scene1Broken';
import Scene2Frontend from './components/Scene2Frontend';
import Scene3Fullstack from './components/Scene3Fullstack';
import './App.css';

function App() {
  const [scene, setScene] = useState(1);

  return (
    <>
      <div className="controls">
        <button className={scene === 1 ? 'active' : ''} onClick={() => setScene(1)}>1번 장면</button>
        <button className={scene === 2 ? 'active' : ''} onClick={() => setScene(2)}>2번 장면</button>
        <button className={scene === 3 ? 'active' : ''} onClick={() => setScene(3)}>3번 장면</button>
      </div>

      {scene === 1 && <Scene1Broken />}
      {scene === 2 && <Scene2Frontend />}
      {scene === 3 && <Scene3Fullstack />}
    </>
  );
}

export default App;
