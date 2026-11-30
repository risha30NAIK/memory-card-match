import { useState, useEffect } from 'react';
import Card from './Card.jsx';

const SYMBOLS = ['🐶', '🐱', '🦊', '🐼', '🐸', '🦁', '🐵', '🐙'];
const PAIRS = { easy: 4, medium: 6, hard: 8 };

// Fisher-Yates shuffle
function shuffle(list) {
  const a = [...list];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

// Two copies of each symbol, shuffled, each with a unique id
function buildDeck(level) {
  const chosen = SYMBOLS.slice(0, PAIRS[level]);
  return shuffle([...chosen, ...chosen]).map((symbol, id) => ({ id, symbol }));
}

// STATEFUL component: holds all the game state - deck, flipped cards,
// matched cards, move counter and timer.
export default function GameBoard({ level, player, onFinish, onQuit }) {
  const [deck] = useState(() => buildDeck(level)); // built once per game
  const [flipped, setFlipped] = useState([]); // ids of cards currently face-up (max 2)
  const [matched, setMatched] = useState([]); // ids of cards already matched
  const [moves, setMoves] = useState(0);
  const [seconds, setSeconds] = useState(0);
  const [running, setRunning] = useState(false);

  // Timer: starts on the first flip, stops when the game ends
  useEffect(() => {
    if (!running) return;
    const timer = setInterval(() => setSeconds((s) => s + 1), 1000);
    return () => clearInterval(timer); // cleanup
  }, [running]);

  // Win check: runs every time "matched" changes
  useEffect(() => {
    if (deck.length > 0 && matched.length === deck.length) {
      setRunning(false);
      onFinish(moves, seconds);
    }
  }, [matched]);

  // onClick handler for a card
  function handleFlip(id) {
    // ignore clicks while 2 cards are showing, or on cards already open/matched
    if (flipped.length === 2 || flipped.includes(id) || matched.includes(id)) return;
    if (!running) setRunning(true);

    const nowFlipped = [...flipped, id];
    setFlipped(nowFlipped);

    if (nowFlipped.length === 2) {
      setMoves((m) => m + 1); // one move = two cards turned
      const [a, b] = nowFlipped;
      if (deck[a].symbol === deck[b].symbol) {
        setMatched((m) => [...m, a, b]); // it's a pair!
        setFlipped([]);
      } else {
        setTimeout(() => setFlipped([]), 800); // flip back after a short delay
      }
    }
  }

  return (
    <div className="card">
      <div className="status">
        <span>Player: <strong>{player}</strong></span>
        <span>Moves: <strong>{moves}</strong></span>
        <span>Time: <strong>{seconds}s</strong></span>
        <span>Pairs: <strong>{matched.length / 2}/{deck.length / 2}</strong></span>
      </div>

      <div className={`grid ${level}`}>
        {deck.map((card) => (
          <Card
            key={card.id}
            symbol={card.symbol}
            faceUp={flipped.includes(card.id) || matched.includes(card.id)}
            matched={matched.includes(card.id)}
            onClick={() => handleFlip(card.id)}
          />
        ))}
      </div>

      <button onClick={onQuit}>Quit to menu</button>
    </div>
  );
}
