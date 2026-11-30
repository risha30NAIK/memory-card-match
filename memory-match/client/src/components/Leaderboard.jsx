const TABS = ['easy', 'medium', 'hard'];

// STATELESS component: draws the leaderboard it is given.
// Tab clicks and the Clear button are passed up through function props.
export default function Leaderboard({ entries, stats, level, highlight, onLevelChange, onClear }) {
  return (
    <div className="card">
      <h2>Leaderboard</h2>

      <div className="levels">
        {TABS.map((t) => (
          <button
            key={t}
            className={level === t ? 'chip active' : 'chip'}
            onClick={() => onLevelChange(t)}
          >
            {t.charAt(0).toUpperCase() + t.slice(1)}
          </button>
        ))}
      </div>

      {stats && (
        <p className="muted small">
          {stats.games} games played
          {stats.bestMoves !== null && <> &middot; best: {stats.bestMoves} moves by {stats.bestPlayer}</>}
        </p>
      )}

      {entries.length === 0 ? (
        <p className="muted">No scores yet. Be the first!</p>
      ) : (
        <table>
          <thead>
            <tr><th>#</th><th>Player</th><th>Moves</th><th>Time</th><th>Date</th></tr>
          </thead>
          <tbody>
            {entries.map((e) => (
              <tr
                key={e.id}
                className={highlight && e.player.toLowerCase() === highlight.trim().toLowerCase() ? 'me' : ''}
              >
                <td>{e.rank}</td>
                <td>{e.player}</td>
                <td>{e.moves}</td>
                <td>{e.seconds}s</td>
                <td>{e.playedOn}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}

      <button className="danger" onClick={onClear}>Clear this leaderboard</button>
    </div>
  );
}
