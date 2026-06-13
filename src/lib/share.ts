import { getGuessStatuses } from "./statuses";

const LEVEL_NAMES = ["Breath of the Wild", "Tears of the Kingdom"];

export const shareStatus = (guesses: string[], level: number) => {
  navigator.clipboard.writeText(
    "Rachel's Birthday Gift Password\n" +
    LEVEL_NAMES[level] +
    " — " +
    guesses.length +
    " guesses\n\n" +
    generateEmojiGrid(guesses)
  );
};

export const generateEmojiGrid = (guesses: string[]) => {
  return guesses
    .map((guess) => {
      const status = getGuessStatuses(guess);
      return guess
        .split("")
        .map((letter, i) => {
          switch (status[i]) {
            case "correct":
              return "🟩";
            case "present":
              return "🟨";
            default:
              return "⬜";
          }
        })
        .join("");
    })
    .join("\n");
};
