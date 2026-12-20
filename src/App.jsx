
import React, { useState } from 'react';

const makeGame = () => {
  const numbers = Array.from({ length: 45 }, (_, i) => i + 1);
  const selected = [];

  while (selected.length < 6) {
    const index = Math.floor(Math.random() * numbers.length);
    selected.push(numbers.splice(index, 1)[0]);
  }

  return selected.sort((a, b) => a - b);
};

function App() {
  const [games, setGames] = useState(
    Array.from({ length: 5 }, makeGame)
  );

  const [saved, setSaved] = useState([]);

  const generate = () => {
    setGames(Array.from({ length: 5 }, makeGame));
  };

  const saveGames = () => {
    setSaved(prev => [...prev, ...games]);
    alert('번호를 저장했어요!');
  };

  const getColor = n => {
    if (n <= 10) return '#fbc02d';
    if (n <= 20) return '#3498db';
    if (n <= 30) return '#e74c3c';
    if (n <= 40) return '#777';
    return '#27ae60';
  };

  return (
    <div className="app">
      <header>
        <div className="logo">🎰</div>
        <h1>AI 로또 분석소</h1>
        <p>통계로 살펴보는 나만의 행운 번호</p>
      </header>

      <section className="hero">
        <span>✨ 오늘의 예상번호</span>
        <h2>행운의 5게임</h2>
        <p>1부터 45까지, 중복 없는 번호 6개</p>
        <button onClick={generate}>🔄 새로운 번호 생성</button>
      </section>

      <section className="games">
        {games.map((game, index) => (
          <div className="game" key={index}>
            <strong>{index + 1}게임</strong>
            <div className="balls">
              {game.map(number => (
                <span
                  key={number}
                  className="ball"
                  style={{ background: getColor(number) }}
                >
                  {number}
                </span>
              ))}
            </div>
          </div>
        ))}
      </section>

      <div className="actions">
        <button onClick={generate}>번호 다시 뽑기</button>
        <button onClick={saveGames}>❤️ 번호 저장</button>
      </div>

      <section className="analysis">
        <h2>📊 번호 분석 안내</h2>
        <p>번호별 출현 빈도와 홀짝 비율 분석 기능을 준비 중입니다.</p>
        <p>과거 당첨번호 통계는 미래 당첨을 보장하지 않습니다.</p>
      </section>

      <section className="saved">
        <h2>💾 저장한 번호</h2>
        {saved.length === 0
          ? <p>아직 저장한 번호가 없습니다.</p>
          : saved.map((game, i) => (
            <p key={i}>{game.join(' · ')}</p>
          ))}
      </section>

      <footer>AI LOTTO PICK · 행운을 빌어요 🍀</footer>
    </div>
  );
}

export default App;
