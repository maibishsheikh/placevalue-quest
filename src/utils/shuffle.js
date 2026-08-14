// src/utils/shuffle.js

export function shuffleArray(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

export function generateSessionQuestions(bank) {
  // bank is an array of questions or an object mapping districts
  if (Array.isArray(bank)) {
    return [...bank];
  }
  if (typeof bank === 'function') {
    return bank();
  }
  return [];
}
