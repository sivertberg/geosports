import { QUESTIONS, type Question } from "./questions";

function seededRandom(seed: number) {
  let s = seed;
  return () => {
    s = (s * 16807 + 0) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

function shuffleWithSeed<T>(arr: T[], seed: number): T[] {
  const result = [...arr];
  const rand = seededRandom(seed);
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}

export function getDaySeed(date: Date = new Date()): number {
  const y = date.getFullYear();
  const m = date.getMonth();
  const d = date.getDate();
  return y * 10000 + m * 100 + d;
}

export function getDayNumber(date: Date = new Date()): number {
  const epoch = new Date(2025, 0, 1);
  return Math.floor((date.getTime() - epoch.getTime()) / 86400000);
}

export function getDailyQuestions(date: Date = new Date()): Question[] {
  const seed = getDaySeed(date);
  const shuffled = shuffleWithSeed(QUESTIONS, seed);
  return shuffled.slice(0, 5);
}

let practiceCounter = 0;

export function getPracticeQuestions(): Question[] {
  const seed = Date.now() + ++practiceCounter;
  const shuffled = shuffleWithSeed(QUESTIONS, seed);
  return shuffled.slice(0, 5);
}
