import { CompletedRow } from "./CompletedRow";
import { CurrentRow } from "./CurrentRow";

type Props = {
  guesses: string[];
  currentGuess: string;
};

export const Grid = ({ guesses, currentGuess }: Props) => {
  return (
    <div className="pb-6">
      {guesses.map((guess, i) => (
        <CompletedRow key={i} guess={guess} />
      ))}
      <CurrentRow guess={currentGuess} />
    </div>
  );
};
