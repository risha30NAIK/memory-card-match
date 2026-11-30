const LEVELS = [
  { key: 'easy', label: 'Easy', info: '4 pairs' },
  { key: 'medium', label: 'Medium', info: '6 pairs' },
  { key: 'hard', label: 'Hard', info: '8 pairs' },
];

// STATELESS component: the name and level live in App. This component only
// shows them (controlled input) and reports user actions upward via callbacks.
export default function StartPanel({ player, level, onPlayerChange, onLevelChange, onStart }) {
  // onSubmit handler: pressing Enter or clicking Start both trigger this
  function handleSubmit(e) {
    e.preventDefault();
    onStart();
  }

  return (
    <form className="card start" onSubmit={handleSubmit}>
      <h2>New game</h2>
      <input
        placeholder="Your name"
        maxLength={12}
        value={player}
        onChange={(e) => onPlayerChange(e.target.value)}
      />
      <div className="levels">
        {LEVELS.map((l) => (
          <button
            type="button"
            key={l.key}
            className={level === l.key ? 'chip active' : 'chip'}
            onClick={() => onLevelChange(l.key)}
          >
            {l.label} <small>({l.info})</small>
          </button>
        ))}
      </div>
      <button type="submit" className="primary">Start game</button>
    </form>
  );
}
