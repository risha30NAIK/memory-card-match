import { buildSchema } from 'graphql';

// GraphQL schema in SDL (Schema Definition Language).
// Query    = read operations
// Mutation = write operations
//Explain: This query fetches the leaderboard according to the selected difficulty level.
// type levestats-->Explain: It displays the number of games played and the best player's score.
export const schema = buildSchema(`
  type Score {
    id: ID!
    player: String!
    level: String!
    moves: Int!
    seconds: Int!
    playedOn: String!
    rank: Int!
  }

  type SubmitResult {
    score: Score!
    personalBest: Boolean!
  }
  type LevelStats {
    level: String!
    games: Int!
    bestMoves: Int
    bestPlayer: String
  }

  type Query {
    leaderboard(level: String!, limit: Int): [Score!]!
    levelStats(level: String!): LevelStats!
  }

  type Mutation {
    submitScore(player: String!, level: String!, moves: Int!, seconds: Int!): SubmitResult!
    clearLeaderboard(level: String!): Int!
  }
`);
//This mutation saves the player's score after completing the game --Submitsocre.