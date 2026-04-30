const STORAGE_KEY = 'operatorQuestLeaderboard';
const MAX_ENTRIES = 10;

export function getLeaderboard() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
  } catch {
    return [];
  }
}

/** Saves a new entry and returns the updated top-10 list. */
export function saveScore(entry) {
  const board = getLeaderboard();
  board.push(entry);
  board.sort((a, b) => b.score - a.score);
  const top = board.slice(0, MAX_ENTRIES);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(top));
  return top;
}

export function clearLeaderboard() {
  localStorage.removeItem(STORAGE_KEY);
}
