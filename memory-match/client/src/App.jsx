import { useState, useEffect } from 'react';
import { fetchLeaderboard, fetchLevelStats, submitScore, clearLeaderboard } from './api.js';
import StartPanel from './components/StartPanel.jsx';
import GameBoard from './components/GameBoard.jsx';
import ResultBanner from './components/ResultBanner.jsx';
import Leaderboard from './components/Leaderboard.jsx';

// STATEFUL component: owns the app-wide state (who is playing, which screen,
// leaderboard data) and passes it to children through props.
export default function App() {
  const [screen, setScreen] = useState('home'); // 'home' | 'play' | 'result'
  const [player, setPlayer] = useState('');
  const [level, setLevel] = useState('easy');
  const [gameId, setGameId] = useState(0);       // changing this key restarts GameBoard
  const [result, setResult] = useState(null);    // { moves, seconds, rank, personalBest }
  const [boardLevel, setBoardLevel] = useState('easy');
  const [entries, setEntries] = useState([]);
  const [stats, setStats] = useState(null);
  const [error, setError] = useState('');

  // Re-query the leaderboard on first load and whenever the leaderboard tab changes
  useEffect(() => {
    loadBoard(boardLevel);
  }, [boardLevel]);

  async function loadBoard(lvl) {
    try {
      const [lb, st] = await Promise.all([fetchLeaderboard(lvl), fetchLevelStats(lvl)]);
      setEntries(lb.leaderboard);
      setStats(st.levelStats);
      setError('');
    } catch (e) {
      setError('Could not reach the server. Is it running on port 4000? (' + e.message + ')');
    }
  }

  // ---- Event handlers passed down as props ----
  function handleStart() {
    if (!player.trim()) {
      setError('Enter your name first.');
      return;
    }
    setError('');
    setGameId((g) => g + 1);
    setScreen('play');
  }

  // Called by GameBoard when every pair has been matched
  async function handleFinish(moves, seconds) {
    try {
      const data = await submitScore(player, level, moves, seconds); // mutation
      setResult({
        moves,
        seconds,
        rank: data.submitScore.score.rank,
        personalBest: data.submitScore.personalBest,
      });
      setBoardLevel(level);
      await loadBoard(level); // re-query so the leaderboard shows the new score
    } catch (e) {
      setResult({ moves, seconds, rank: null, personalBest: false });
      setError(e.message);
    }
    setScreen('result');
  }

  async function handleClear() {
    if (!window.confirm(`Clear the ${boardLevel} leaderboard?`)) return;
    await clearLeaderboard(boardLevel); // mutation
    await loadBoard(boardLevel);
  }

  return (
    <div className="container">
      <header>
        <h1>Memory Match</h1>
        <p className="tagline">Match all the pairs in the fewest moves and climb the leaderboard.</p>
      </header>

      {error && <div className="error">{error}</div>}

      {screen === 'home' && (
        <StartPanel
          player={player}
          level={level}
          onPlayerChange={setPlayer}
          onLevelChange={setLevel}
          onStart={handleStart}
        />
      )}

      {screen === 'play' && (
        <GameBoard
          key={gameId}
          level={level}
          player={player}
          onFinish={handleFinish}
          onQuit={() => setScreen('home')}
        />
      )}

      {screen === 'result' && result && (
        <ResultBanner
          result={result}
          onAgain={() => {
            setGameId((g) => g + 1);
            setScreen('play');
          }}
          onHome={() => setScreen('home')}
        />
      )}

      <Leaderboard
        entries={entries}
        stats={stats}
        level={boardLevel}
        highlight={player}
        onLevelChange={setBoardLevel}
        onClear={handleClear}
      />
    </div>
  );
}
