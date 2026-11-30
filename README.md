# 🧠 Memory Card Match

A full-stack memory card matching game developed using React, Node.js, Express and GraphQL. Players flip cards to find matching pairs, track their moves and time, and compete for the best rank on a leaderboard.

## 🎮 About the Project

Memory Card Match is an interactive web game where players try to find matching pairs of cards in the fewest moves and shortest time.

Players can enter their name, choose a difficulty level, play the game and view their scores on a leaderboard. The project demonstrates full-stack web development concepts, React component design, event handling and GraphQL API integration.

## ✨ Features

- Three difficulty levels: Easy, Medium and Hard
- Interactive card-flipping gameplay
- Random card shuffling using the Fisher-Yates algorithm
- Move counter and game timer
- Matching cards remain highlighted
- Score submission after completing a game
- Leaderboard with player rankings
- Personal-best score detection
- Leaderboard filtering by difficulty
- Clear leaderboard functionality
- Responsive user interface
- Backend score storage using JSON

## 🛠️ Technologies Used

| Technology | Purpose |
|---|---|
| React 18 | Frontend user interface |
| Vite | Frontend development and build tool |
| JavaScript | Application logic |
| Node.js | Backend runtime |
| Express.js | Backend server |
| GraphQL | API communication |
| Fetch API | Sending requests from frontend |
| JSON | Score storage |
| CSS | Styling and responsive layout |

## 🎯 Difficulty Levels

| Level | Pairs | Total Cards |
|---|---:|---:|
| Easy | 4 | 8 |
| Medium | 6 | 12 |
| Hard | 8 | 16 |

## 🏗️ Project Architecture

The application follows a frontend-backend architecture.

1. The user interacts with the React frontend.
2. React handles user events and game state.
3. The Fetch API sends GraphQL requests to the backend.
4. Node.js and Express process the requests.
5. GraphQL resolvers perform the required operations.
6. Scores are stored in a JSON file.
7. The response is returned to React and the UI is updated.

## 🧩 React Components

| Component | Description |
|---|---|
| `App` | Main component that manages application screens, player details, results and leaderboard data |
| `StartPanel` | Allows players to enter their name and select a difficulty |
| `GameBoard` | Handles card flipping, matching, moves, timer and game completion |
| `Card` | Displays an individual memory card |
| `ResultBanner` | Displays the game result, rank and personal-best message |
| `Leaderboard` | Displays player rankings and statistics |

## ⚛️ React Concepts Implemented

- Reusable React components
- Stateful and stateless components
- Props and state management
- `useState`
- `useEffect`
- Lifting state up
- Controlled inputs
- Event handling using `onClick`, `onChange` and `onSubmit`

## 🔗 GraphQL API

The application uses GraphQL for frontend-backend communication.

### Queries

- `leaderboard` – Retrieves leaderboard entries for a selected difficulty.
- `levelStats` – Retrieves statistics such as games played and best score.

### Mutations

- `submitScore` – Saves a completed game score and returns ranking information.
- `clearLeaderboard` – Clears scores for the selected difficulty level.

## 💾 Data Storage

Game scores are stored in a JSON file (`scores.json`) on the backend.

Scores are ranked based on:
1. Fewest moves
2. Shortest time when moves are tied

## 🚀 Getting Started

### Prerequisites

- Node.js (version 18 or higher)
- npm

### 1. Clone the repository

```bash
git clone https://github.com/YOUR-USERNAME/memory-card-match.git
```

### 2. Navigate to the project folder

```bash
cd memory-card-match
```

### 3. Start the backend

```bash
cd server
npm install
npm start
```

The GraphQL backend will run at:

```text
http://localhost:4000/graphql
```

### 4. Start the frontend

Open a second terminal:

```bash
cd client
npm install
npm run dev
```

Open the local URL provided by Vite, usually:

```text
http://localhost:5173
```

## 📸 Screenshots

### Start Screen
_Add your start screen screenshot here._

### Gameplay
_Add your gameplay screenshot here._

### Game Result
_Add your completed game screenshot here._

### Leaderboard
_Add your leaderboard screenshot here._

## 🔮 Future Improvements

- MongoDB integration using Mongoose
- User authentication and profiles
- Card flip animations
- Sound effects
- Additional game levels
- Daily challenges

## 👩‍💻 Developer

**Risha Naik Simepurushkar**  
Master of Computer Applications (MCA) Student

## 📄 License

This project was developed for academic learning and demonstration of full-stack web development concepts.
