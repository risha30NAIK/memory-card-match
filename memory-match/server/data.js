import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

// Simple JSON-file storage so scores survive server restarts.
// (A full MERN app would use MongoDB here - see README for the upgrade note.)
const __dirname = path.dirname(fileURLToPath(import.meta.url));
const FILE = path.join(__dirname, 'scores.json');

const today = new Date().toISOString().slice(0, 10);

const seed = [
  { id: 's1', player: 'Ananya', level: 'easy', moves: 5, seconds: 14, playedOn: today },
  { id: 's2', player: 'Rohan', level: 'easy', moves: 7, seconds: 22, playedOn: today },
  { id: 's3', player: 'Meera', level: 'medium', moves: 11, seconds: 41, playedOn: today },
  { id: 's4', player: 'Karthik', level: 'medium', moves: 14, seconds: 55, playedOn: today },
  { id: 's5', player: 'Ananya', level: 'hard', moves: 19, seconds: 83, playedOn: today },
];

export function loadScores() {
  try {
    return JSON.parse(fs.readFileSync(FILE, 'utf-8'));
  } catch {
    saveScores(seed);
    return [...seed];
  }
}

export function saveScores(scores) {
  fs.writeFileSync(FILE, JSON.stringify(scores, null, 2));
}
