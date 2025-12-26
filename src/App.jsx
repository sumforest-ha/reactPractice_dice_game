import { useState } from 'react';
import Button from './Button/Button';
import Board from './Board/Board';
import styles from './App.module.css';

function random(n) {
  return Math.ceil(Math.random() * n);
}

function App() {
  const [myHistory, setMyHistory] = useState([]);
  const [otherHistory, setOtherHistory] = useState([]);

  const handleRollClick = () => {
    const nextMyNum = random(6);
    const nextOtherNum = random(6);
    setMyHistory([...myHistory, nextMyNum]);
    setOtherHistory([...otherHistory, nextOtherNum]);
  };

  const handleClearClick = () => {
    setMyHistory([]);
    setOtherHistory([]);
  };

  const myNum = myHistory[myHistory.length - 1] || 1;
  const otherNum = otherHistory[otherHistory.length - 1] || 1;

  return (
    <div className={styles.main}>
      <div className={styles.header}>
        <h1 className={styles.title}>주사위 게임</h1>
        <Button color="purple" onClick={handleRollClick}>
          던지기
        </Button>
      </div>
      <hr className={styles.divider} />
      <h2 className={styles.subtitle}>경기 결과</h2>
      <div className={styles.boards}>
        <Board name="나" color="purple" gameHistory={myHistory} isLoser={myNum < otherNum} />
        <Board name="상대" color="red" gameHistory={otherHistory} isLoser={otherNum < myNum} />
      </div>
      <div className={styles.resetButton}>
        <Button color="navy" onClick={handleClearClick}>
          처음부터
        </Button>
      </div>
    </div>
  );
}

export default App;
