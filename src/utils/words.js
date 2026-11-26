export const WORD_LENGTH = 5;
export const MAX_GUESSES = 6;

export const WORDS = [
  "apple"
];

export const pickWord = () => WORDS[Math.floor(Math.random() * WORDS.length)].toUpperCase();
