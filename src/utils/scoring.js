// src/utils/scoring.js

export function calcXP(attemptCount = 1, hintsUsed = 0, streak = 0) {
  let base = 10;
  if (attemptCount === 1) base += 5; // First try bonus
  if (hintsUsed === 0)    base += 5; // No hints bonus
  if (streak >= 3)        base += Math.min(streak * 2, 20); // Streak bonus
  return base;
}

export function calcStars(correctCount, total = 10) {
  if (total === 0) return 0;
  const pct = correctCount / total;
  if (pct >= 0.9) return 3;
  if (pct >= 0.7) return 2;
  if (pct >= 0.5) return 1;
  return 0;
}
