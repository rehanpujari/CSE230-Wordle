/**
 * Returns an array of statuses ("correct" | "present" | "absent") for a guess.
 * Two passes so duplicate letters are scored like the real game.
 */
export function evaluateGuess(guess, solution) {
  const result = Array(guess.length).fill("absent");
  const remaining = {};

  // Pass 1: greens, and count unmatched solution letters
  for (let i = 0; i < guess.length; i++) {
    if (guess[i] === solution[i]) result[i] = "correct";
    else remaining[solution[i]] = (remaining[solution[i]] || 0) + 1;
  }

  // Pass 2: yellows, limited by remaining letter counts
  for (let i = 0; i < guess.length; i++) {
    if (result[i] === "correct") continue;
    const ch = guess[i];
    if (remaining[ch] > 0) {
      result[i] = "present";
      remaining[ch]--;
    }
  }
  return result;
}

const RANK = { absent: 1, present: 2, correct: 3 };

/** Best-known status per letter across all past guesses (for the keyboard). */
export function buildKeyStatuses(pastGuesses, solution) {
  const map = {};
  for (const guess of pastGuesses) {
    const statuses = evaluateGuess(guess, solution);
    guess.split("").forEach((ch, i) => {
      if (!map[ch] || RANK[statuses[i]] > RANK[map[ch]]) map[ch] = statuses[i];
    });
  }
  return map;
}
