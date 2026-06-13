import { WORDS } from "../constants/wordlist";

export const WORD_LENGTH = 16;

export let solution = WORDS[0].toUpperCase();

export const setSolution = (s: string) => {
  solution = s;
};

export const isWordInWordList = (word: string) => {
  if (word.length !== WORD_LENGTH) return false;
  return /^[A-Za-z0-9]+$/.test(word);
};

export const isWinningWord = (word: string) => {
  return solution === word.toUpperCase();
};
