# Viva Questions and Answers - Memory Card Match

## A. Project basics

**Q1. What does your project do?**
It is a memory card game. The player flips two cards at a time to find all pairs. When finished, moves and time are sent to a GraphQL server which ranks the player on a leaderboard.

**Q2. Why did you choose this idea?**
It is interactive and easy to demonstrate, and it needs real state management (flipped, matched, moves, timer) plus a natural use of GraphQL (read the leaderboard, write a score).

**Q3. Which technologies did you use?**
React (Vite) frontend, Node.js + Express server, the `graphql` library for schema and execution, Fetch API for communication, a JSON file for storage.

**Q4. How is a player ranked?**
Fewest moves wins. If two players have the same moves, the faster time wins. Ranking is done in the server (`sortedForLevel` in resolvers.js).

## B. React components

**Q5. Which components are stateful and which are stateless?**
Stateful: `App` (screen, player, level, leaderboard, error) and `GameBoard` (deck, flipped, matched, moves, seconds, running). Stateless: `StartPanel`, `Card`, `ResultBanner`, `Leaderboard`.

**Q6. Why is `Card` stateless?**
A card has no memory of its own. Whether it is face up or matched is decided by `GameBoard`, which passes `faceUp` and `matched` as props. The card only draws itself and calls `onClick`.

**Q7. Why is the player name stored in `App`, not in `StartPanel`?**
`App` needs the name later to submit the score and highlight the player's row in the leaderboard. So the state is "lifted up" to the common parent and `StartPanel` is a controlled, stateless component.

**Q8. State vs props?**
State belongs to a component and changes through setState. Props are passed from parent to child and are read-only.

**Q9. What is `key` in `deck.map(...)` and why is it needed?**
A unique id for each list item so React can update only the changed card instead of re-creating the whole list.

**Q10. Why `key={gameId}` on `GameBoard` in App?**
Changing a component's key makes React destroy and re-create it. Incrementing `gameId` gives a fresh shuffled deck and resets all game state for "Play again".

**Q11. What does `useState(() => buildDeck(level))` do?**
The function form runs only once, on the first render, so the deck is shuffled once and does not reshuffle on every re-render.

**Q12. Explain the two `useEffect` hooks in GameBoard.**
(1) Timer: when `running` becomes true it starts `setInterval` to add one second each time; the returned cleanup function clears the interval. (2) Win check: runs whenever `matched` changes; if all cards are matched it stops the timer and calls `onFinish(moves, seconds)`.

**Q13. Why do you need the cleanup function in the timer effect?**
Without `clearInterval`, the interval would keep running after the game ends or the component is removed, causing memory leaks and wrong counts.

**Q14. How is the deck shuffled?**
Fisher-Yates shuffle in `shuffle()`. Two copies of each emoji are shuffled, then each gets a unique id.

## C. Event handling

**Q15. Which events did you use?**
`onSubmit` (start form), `onChange` (name input), `onClick` (level chips, cards, quit, play again, leaderboard tabs, clear).

**Q16. Trace what happens when I click a card.**
`Card` onClick -> `handleFlip(id)` in GameBoard -> id added to `flipped` -> if two cards are open, `moves` increases; same symbol -> ids added to `matched`; different -> `setTimeout` flips them back after 0.8 s -> React re-renders the board.

**Q17. Why do you ignore clicks when `flipped.length === 2`?**
To stop the player from opening a third card while the two mismatched cards are still showing.

**Q18. Why `e.preventDefault()` in the form handler?**
A form submit normally reloads the page; preventDefault stops that so React handles it.

**Q19. Why `onClick={() => handleFlip(card.id)}` and not `onClick={handleFlip(card.id)}`?**
The second form calls the function immediately while rendering. The arrow function waits until the click.

**Q20. What is a controlled input?**
An input whose `value` comes from state and is updated by `onChange`, so React is the single source of truth.

## D. GraphQL

**Q21. What is GraphQL and how is it different from REST?**
A query language where the client asks for exactly the fields it needs from a single endpoint. REST has many endpoints with fixed responses and can over- or under-fetch.

**Q22. What is a schema?**
The contract of the API: types (`Score`, `SubmitResult`, `LevelStats`) and the allowed Query and Mutation operations. Mine is in `schema.js`.

**Q23. Query vs mutation in your project?**
Queries read: `leaderboard`, `levelStats`. Mutations write: `submitScore`, `clearLeaderboard`.

**Q24. What is a resolver?**
A function that returns the data for a schema field. `leaderboard` filters by level, sorts and limits; `submitScore` validates, saves and returns the rank.

**Q25. What does `rank: Int!` mean and where does it come from?**
`Int!` is a non-null integer. `rank` is a computed field: it is not stored in the file; `toScore()` works it out from the sorted list each time.

**Q26. What validation does the server do and why?**
`submitScore` checks the level, name length (1 to 12) and that moves are at least the number of pairs (you cannot match 4 pairs in 2 moves). The server never trusts the client, because anyone could send a fake request.

**Q27. How does React call GraphQL?**
`api.js` uses `fetch` to POST `{ query, variables }` as JSON to `http://localhost:4000/graphql` and returns `json.data`.

**Q28. What are variables ($level) and why use them?**
Values sent separately from the query text. Safer than string concatenation and the same query can be reused.

**Q29. How are errors handled?**
Resolvers `throw new Error`; GraphQL returns them in `json.errors`; `gql()` throws; `App` catches and shows a red message.

**Q30. What does `submitScore` return and how is it used?**
`{ personalBest, score { id rank moves seconds } }`. `ResultBanner` shows the rank and a "New personal best!" message.

**Q31. What does `cors()` do?**
Allows the browser app on port 5173 to call the API on port 4000 (different origins).

## E. Extra / "what if" questions

**Q32. How would you add MongoDB?**
Create a Mongoose `Score` model; replace `loadScores/saveScores` in the resolvers with `Score.find().sort(...)` and `Score.create()`. The schema and React code stay the same.

**Q33. How would you add a global timer limit or a "best time" leaderboard?**
Add a `sortBy` argument to the `leaderboard` query and change the comparator in `sortedForLevel`.

**Q34. How would you add login so names cannot be faked?**
Add a `login` mutation returning a token, send the token in the request header, and read the player from it in the resolver instead of taking `player` as an argument.

**Q35. What is the Virtual DOM?**
React's in-memory copy of the UI. On a state change it compares old and new versions and updates only the real DOM parts that changed.

**Q36. What would you improve?**
MongoDB, user accounts, card flip animation, sound, more levels, and a "daily challenge" with the same deck for all players.
