// STATELESS component: shows the outcome of a finished game.
// The rank and personalBest values come from the GraphQL submitScore mutation.
export default function ResultBanner({ result, onAgain, onHome }) {
  return (
    <div className="card result">
      <h2>You did it!</h2>
      <p>
        Finished in <strong>{result.moves} moves</strong> and <strong>{result.seconds} seconds</strong>.
      </p>
      {result.rank && <p className="rank">Leaderboard rank: #{result.rank}</p>}
      {result.personalBest && <p className="pb">New personal best!</p>}
      <div className="actions">
        <button className="primary" onClick={onAgain}>Play again</button>
        <button onClick={onHome}>Change level</button>
      </div>
    </div>
  );
}
