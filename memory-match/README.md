# Memory Card Match - GraphQL Leaderboard

A micro project for **Full Stack Web Development using MERN** (React components, event handling, GraphQL API integration).

**Objective:** A card-matching game where the player flips two cards at a time to find all pairs. When the game ends, the number of moves and time are sent to a GraphQL server, which ranks the player on a leaderboard (fewest moves wins).

**Problem statement:** Simple games are forgotten quickly because there is nothing to beat. This project adds a persistent leaderboard so players can compete for the best (lowest) move count on three difficulty levels.

## Folder structure

```
memory-match/
├── server/                      GraphQL API (Node + Express + graphql)
│   ├── index.js                 Express app, single POST /graphql endpoint
│   ├── schema.js                GraphQL schema (types, Query, Mutation)
│   ├── resolvers.js             Resolver functions (ranking, validation)
│   ├── data.js                  JSON file storage + seed scores
│   └── package.json
└── client/                      React frontend (Vite)
    ├── index.html
    └── src/
        ├── main.jsx             Entry point
        ├── App.jsx              STATEFUL: screen, player, level, leaderboard
        ├── api.js               Fetch API calls (queries + mutations)
        ├── styles.css
        └── components/
            ├── GameBoard.jsx    STATEFUL: deck, flipped, matched, moves, timer
            ├── StartPanel.jsx   stateless (onChange, onClick, onSubmit)
            ├── Card.jsx         stateless (onClick)
            ├── ResultBanner.jsx stateless
            └── Leaderboard.jsx  stateless (onClick tabs, Clear button)
```

## How to run (needs Node.js 18+)

Open **two terminals**.

**Terminal 1 - backend**
```
cd memory-match/server
npm install
npm start
```
You should see: `Memory Match API ready at http://localhost:4000/graphql`

**Terminal 2 - frontend**
```
cd memory-match/client
npm install
npm run dev
```
Open the link it prints (usually http://localhost:5173).

If the page shows "Could not reach the server", the backend (Terminal 1) is not running.

## How to play (for your demo)

1. Type your name, choose Easy / Medium / Hard, click **Start game**.
2. Click two cards. Matching cards stay open (green); different cards flip back.
3. One move = two cards turned. The timer starts on your first click.
4. When all pairs are matched, the score is submitted automatically and you see your **rank** and whether it is a **personal best**.
5. The leaderboard updates instantly. Use the tabs to see other levels.

## GraphQL operations

| Type     | Name               | Purpose                                              |
|----------|--------------------|------------------------------------------------------|
| Query    | `leaderboard`      | Top 10 scores for a level (with computed `rank`)     |
| Query    | `levelStats`       | Games played, best moves, best player for a level    |
| Mutation | `submitScore`      | Validate and save a score; returns rank + personalBest |
| Mutation | `clearLeaderboard` | Remove all scores of one level                       |

Quick test without the UI (server running; Windows CMD syntax):
```
curl -X POST http://localhost:4000/graphql -H "Content-Type: application/json" -d "{\"query\":\"{ leaderboard(level: \\\"easy\\\") { rank player moves } }\"}"
```
Easier: use the browser console or Postman with the same JSON body.

## Where each marking criterion is covered

1. **Stateful vs stateless components** - `App` and `GameBoard` use `useState`/`useEffect`; `StartPanel`, `Card`, `ResultBanner`, `Leaderboard` only receive props.
2. **Event handling** - `onSubmit` (StartPanel), `onChange` (name input), `onClick` (level chips, every card, Quit, Play again, leaderboard tabs, Clear).
3. **GraphQL** - schema in `schema.js`, resolvers in `resolvers.js`, Fetch API in `api.js`; 2 queries, 2 mutations, computed field `rank`, server-side validation.
4. **Documentation** - use the outline below.
5. **Demo and viva** - see `VIVA_QUESTIONS.md`.

## Documentation outline (copy into Word, add screenshots)

1. Title page (name, USN, subject, project title)
2. Objective
3. Problem statement
4. Technologies used
5. Component design (tree diagram + table: component, stateful/stateless, props, state)
6. Event handling (table: event, component, what it triggers)
7. GraphQL schema (paste `schema.js`)
8. Resolvers (paste `resolvers.js`, explain each)
9. Queries and mutations used by the frontend (paste `api.js`)
10. Screenshots: start screen, mid-game board, matched cards, result banner with rank, leaderboard tabs
11. Conclusion and future scope

## Note on the database

To keep the project easy to run and explain, scores are stored in `server/scores.json` (created automatically on first start). To make it full MERN, replace `loadScores`/`saveScores` with a Mongoose `Score` model - the schema and the React app stay unchanged.
