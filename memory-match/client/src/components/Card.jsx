// STATELESS component: a single card. It never decides anything itself;
// it just draws itself from props and calls onClick when clicked.
export default function Card({ symbol, faceUp, matched, onClick }) {
  return (
    <button
      className={`mcard ${faceUp ? 'up' : ''} ${matched ? 'matched' : ''}`}
      onClick={onClick}
      disabled={matched}
    >
      {faceUp ? symbol : '?'}
    </button>
  );
}
