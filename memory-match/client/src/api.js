// All GraphQL communication lives here, using the browser Fetch API.
const ENDPOINT = 'http://localhost:4000/graphql';
//frontend communicate with backend
// Generic helper: sends { query, variables } as a POST and returns result.data
async function gql(query, variables = {}) {
  const res = await fetch(ENDPOINT, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ query, variables }),
  });
  const json = await res.json();
  if (json.errors) throw new Error(json.errors[0].message);
  return json.data;
}

// ---------- QUERIES ----------
export const fetchLeaderboard = (level) =>
  gql(
    `query($level: String!) {
      leaderboard(level: $level, limit: 10) { id player moves seconds playedOn rank }
    }`,
    { level }
  );

export const fetchLevelStats = (level) =>
  gql(`query($level: String!) { levelStats(level: $level) { games bestMoves bestPlayer } }`, { level });

// ---------- MUTATIONS ----------
export const submitScore = (player, level, moves, seconds) =>
  gql(
    `mutation($player: String!, $level: String!, $moves: Int!, $seconds: Int!) {
      submitScore(player: $player, level: $level, moves: $moves, seconds: $seconds) {
        personalBest
        score { id rank moves seconds }
      }
    }`,
    { player, level, moves, seconds }
  );

export const clearLeaderboard = (level) =>
  gql(`mutation($level: String!) { clearLeaderboard(level: $level) }`, { level });
