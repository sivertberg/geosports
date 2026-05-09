import { getDaySeed } from "./daily";

interface GameResult {
  daySeed: number;
  scores: number[];
  totalScore: number;
  distances: number[];
}

interface Stats {
  currentStreak: number;
  maxStreak: number;
  gamesPlayed: number;
  lastPlayedSeed: number;
  totalScore: number;
  results: GameResult[];
}

const KEY = "geosports-stats";

function getStats(): Stats {
  if (typeof window === "undefined") {
    return { currentStreak: 0, maxStreak: 0, gamesPlayed: 0, lastPlayedSeed: 0, totalScore: 0, results: [] };
  }
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) throw new Error();
    return JSON.parse(raw);
  } catch {
    return { currentStreak: 0, maxStreak: 0, gamesPlayed: 0, lastPlayedSeed: 0, totalScore: 0, results: [] };
  }
}

function saveStats(stats: Stats) {
  localStorage.setItem(KEY, JSON.stringify(stats));
}

export function hasPlayedToday(): boolean {
  const stats = getStats();
  return stats.lastPlayedSeed === getDaySeed();
}

export function getTodayResult(): GameResult | null {
  const stats = getStats();
  const seed = getDaySeed();
  return stats.results.find((r) => r.daySeed === seed) ?? null;
}

export function saveResult(scores: number[], distances: number[]) {
  const stats = getStats();
  const todaySeed = getDaySeed();
  const yesterdaySeed = getDaySeed(new Date(Date.now() - 86400000));

  const totalScore = scores.reduce((a, b) => a + b, 0);

  if (stats.lastPlayedSeed === yesterdaySeed) {
    stats.currentStreak += 1;
  } else if (stats.lastPlayedSeed !== todaySeed) {
    stats.currentStreak = 1;
  }

  stats.maxStreak = Math.max(stats.maxStreak, stats.currentStreak);
  stats.gamesPlayed += 1;
  stats.lastPlayedSeed = todaySeed;
  stats.totalScore += totalScore;
  stats.results.push({ daySeed: todaySeed, scores, totalScore, distances });

  // Keep last 30 results
  if (stats.results.length > 30) {
    stats.results = stats.results.slice(-30);
  }

  saveStats(stats);
}

export function getStreak(): { current: number; max: number; gamesPlayed: number } {
  const stats = getStats();
  const todaySeed = getDaySeed();
  const yesterdaySeed = getDaySeed(new Date(Date.now() - 86400000));

  if (stats.lastPlayedSeed !== todaySeed && stats.lastPlayedSeed !== yesterdaySeed) {
    return { current: 0, max: stats.maxStreak, gamesPlayed: stats.gamesPlayed };
  }
  return { current: stats.currentStreak, max: stats.maxStreak, gamesPlayed: stats.gamesPlayed };
}
