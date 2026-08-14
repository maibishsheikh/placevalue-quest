// src/utils/badgeEngine.js

export const BADGES = [
  { id: 'first_digit',       label: 'First Digit Found', icon: '🔍', description: 'Answered your first place-value question correctly!' },
  { id: 'hot_streak_5',      label: 'On Fire!',          icon: '🔥', description: 'Achieved a streak of 5 correct answers in a row.' },
  { id: 'lab_scientist',     label: 'Lab Master',        icon: '🧪', description: 'Successfully finished all 4 interactive simulate labs.' },
  { id: 'boss_slayer',       label: 'Boss Slayer',       icon: '👑', description: 'Defeated a district boss in battle!' },
  { id: 'expanded_expert',   label: 'Expando Prodigy',   icon: '📈', description: 'Mastered standard and expanded numbers.' },
  { id: 'rounding_rider',    label: 'Rounding Ace',      icon: '🎢', description: 'Conquered number line rounding.' },
  { id: 'district_champion', label: 'District Legend',   icon: '🏆', description: 'Scored 8 or more in a single district.' },
  { id: 'place_grand_master',label: 'Grand Master',      icon: '🌟', description: 'Completed the entire learning journey & reflection!' },
];

export function checkBadges(state) {
  const unlocked = [];

  // First correct answer
  if (state.xp >= 10 && !state.badges.includes('first_digit')) {
    unlocked.push('first_digit');
  }

  // 5 streak
  if (state.maxStreak >= 5 && !state.badges.includes('hot_streak_5')) {
    unlocked.push('hot_streak_5');
  }

  // All sim stations complete
  if (state.simStationsComplete?.every(Boolean) && !state.badges.includes('lab_scientist')) {
    unlocked.push('lab_scientist');
  }

  // District champion
  if (state.districtCorrect?.some(c => c >= 8) && !state.badges.includes('district_champion')) {
    unlocked.push('district_champion');
  }

  // Expando expert
  if (state.districtCorrect?.[2] >= 7 && !state.badges.includes('expanded_expert')) {
    unlocked.push('expanded_expert');
  }

  // Rounding ace
  if (state.districtCorrect?.[8] >= 7 && !state.badges.includes('rounding_rider')) {
    unlocked.push('rounding_rider');
  }

  // Full journey
  if (state.phaseComplete?.reflect && !state.badges.includes('place_grand_master')) {
    unlocked.push('place_grand_master');
  }

  return unlocked;
}
