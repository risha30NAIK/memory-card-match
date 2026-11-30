import { loadScores, saveScores } from './data.js';

let scores = loadScores();

// Number of card PAIRS in each level. A game needs at least this many moves,
// because you cannot match N pairs in fewer than N attempts.
const PAIRS = { easy: 4, medium: 6, hard: 8 };

function checkLevel(level) {
  if (!PAIRS[level]) throw new Error('Level must be easy, medium or hard');
}

// Leaderboard order: fewest moves wins; if tied, the faster time wins.
function sortedForLevel(level) {
  return scores
    .filter((s) => s.level === level)
    .sort((a, b) => a.moves - b.moves || a.seconds - b.seconds);
}

// Adds the COMPUTED field "rank" (not stored in the file).
function toScore(score) {
  const rank = sortedForLevel(score.level).findIndex((s) => s.id === score.id) + 1;
  return { ...score, rank };
}

// Root resolvers: each key matches a field name in the schema's Query / Mutation type.
// Signature: (args) => value
export const root = {
  // ---------- QUERIES ----------
  leaderboard: ({ level, limit }) => {
    checkLevel(level);
    return sortedForLevel(level).slice(0, limit || 10).map(toScore);
  },

  levelStats: ({ level }) => {
    checkLevel(level);
    const list = sortedForLevel(level);
    return {
      level,
      games: list.length,
      bestMoves: list.length ? list[0].moves : null,
      bestPlayer: list.length ? list[0].player : null,
    };
  },

  // ---------- MUTATIONS ----------
  submitScore: ({ player, level, moves, seconds }) => {
    checkLevel(level);
    const name = player.trim();
    if (name.length < 1 || name.length > 12) {
      throw new Error('Player name must be 1 to 12 characters');
    }
    // Server-side validation: never trust the client
    if (moves < PAIRS[level] || seconds < 0) {
      throw new Error('Invalid score for this level');
    }

    // Is this better than the player's previous best on the same level?
    const previous = scores.filter(
      (s) => s.level === level && s.player.toLowerCase() === name.toLowerCase()
    );
    const personalBest = previous.length === 0 || moves < Math.min(...previous.map((s) => s.moves));

    const score = {
      id: String(Date.now()),
      player: name,
      level,
      moves,
      seconds,
      playedOn: new Date().toISOString().slice(0, 10),
    };
    scores.push(score);
    saveScores(scores);
    return { score: toScore(score), personalBest };
  },

  clearLeaderboard: ({ level }) => {
    checkLevel(level);
    const before = scores.length;
    scores = scores.filter((s) => s.level !== level);
    saveScores(scores);
    return before - scores.length; // how many records were removed
  },
};
