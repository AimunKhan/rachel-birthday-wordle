import { InformationCircleIcon } from "@heroicons/react/outline";
import { useCallback, useEffect, useState } from "react";
import { WORDS } from "./constants/wordlist";
import { Alert } from "./components/alerts/Alert";
import { Grid } from "./components/grid/Grid";
import { Keyboard } from "./components/keyboard/Keyboard";
import { AboutModal } from "./components/modals/AboutModal";
import { InfoModal } from "./components/modals/InfoModal";
import { WinModal } from "./components/modals/WinModal";
import {
  loadGameStateFromLocalStorage,
  saveGameStateToLocalStorage,
} from "./lib/localStorage";
import {
  isWinningWord,
  isWordInWordList,
  setSolution,
  WORD_LENGTH,
} from "./lib/words";

const TOTAL_LEVELS = WORDS.length;
const LEVEL_NAMES = ["Breath of the Wild", "Tears of the Kingdom"];

function App() {
  const [level, setLevel] = useState(() => {
    const saved = loadGameStateFromLocalStorage();
    const lvl = saved?.level ?? 0;
    setSolution(WORDS[lvl].toUpperCase());
    return lvl;
  });
  const [guesses, setGuesses] = useState<string[]>(
    loadGameStateFromLocalStorage()?.guesses || []
  );
  const [currentGuess, setCurrentGuess] = useState("");
  const [isGameWon, setIsGameWon] = useState(false);
  const [isWinModalOpen, setIsWinModalOpen] = useState(false);
  const [isInfoModalOpen, setIsInfoModalOpen] = useState(false);
  const [isAboutModalOpen, setIsAboutModalOpen] = useState(false);
  const [isWordNotFoundAlertOpen, setIsWordNotFoundAlertOpen] = useState(false);
  const [shareComplete, setShareComplete] = useState(false);

  const isLastLevel = level >= TOTAL_LEVELS - 1;

  useEffect(() => {
    saveGameStateToLocalStorage({ guesses, level });
  }, [guesses, level]);

  useEffect(() => {
    if (isGameWon) {
      setIsWinModalOpen(true);
    }
  }, [isGameWon]);

  const onChar = useCallback(
    (value: string) => {
      if (currentGuess.length < WORD_LENGTH) {
        setCurrentGuess(`${currentGuess}${value}`);
      }
    },
    [currentGuess]
  );

  const onDelete = useCallback(() => {
    setCurrentGuess(currentGuess.slice(0, -1));
  }, [currentGuess]);

  const onEnter = useCallback(() => {
    if (!isWordInWordList(currentGuess)) {
      setIsWordNotFoundAlertOpen(true);
      return setTimeout(() => {
        setIsWordNotFoundAlertOpen(false);
      }, 2000);
    }

    if (currentGuess.length === WORD_LENGTH && !isGameWon) {
      const winningWord = isWinningWord(currentGuess);
      setGuesses((prev) => [...prev, currentGuess]);
      setCurrentGuess("");

      if (winningWord) {
        setIsGameWon(true);
      }
    }
  }, [currentGuess, isGameWon]);

  const levelName = LEVEL_NAMES[level];

  const handleNextLevel = useCallback(() => {
    const nextLevel = level + 1;
    setLevel(nextLevel);
    setGuesses([]);
    setSolution(WORDS[nextLevel].toUpperCase());
    setIsGameWon(false);
    setIsWinModalOpen(false);
  }, [level]);

  return (
    <div className="py-8 max-w-7xl mx-auto sm:px-6 lg:px-8">
      <Alert message="Word not found" isOpen={isWordNotFoundAlertOpen} />
      <Alert
        message="Game copied to clipboard"
        isOpen={shareComplete}
        variant="success"
      />
      <div className="flex w-80 mx-auto items-center mb-8">
        <h1 className="text-xl grow font-bold">Rachel's Birthday Gift Password</h1>

        <InformationCircleIcon
          className="h-6 w-6 cursor-pointer"
          onClick={() => setIsInfoModalOpen(true)}
        />
      </div>
      <div className="flex w-80 mx-auto items-center mb-8">
        <h3>{LEVEL_NAMES[level]} — Guess the 16-character password</h3>
      </div>

      <Grid guesses={guesses} currentGuess={currentGuess} />
      <Keyboard
        onChar={onChar}
        onDelete={onDelete}
        onEnter={onEnter}
        guesses={guesses}
      />
      <WinModal
        isOpen={isWinModalOpen}
        handleClose={() => setIsWinModalOpen(false)}
        guesses={guesses}
        level={level}
        levelName={levelName}
        isLastLevel={isLastLevel}
        onNext={handleNextLevel}
        handleShare={() => {
          setIsWinModalOpen(false);
          setShareComplete(true);
          return setTimeout(() => {
            setShareComplete(false);
          }, 2000);
        }}
      />
      <InfoModal
        isOpen={isInfoModalOpen}
        handleClose={() => setIsInfoModalOpen(false)}
      />
      <AboutModal
        isOpen={isAboutModalOpen}
        handleClose={() => setIsAboutModalOpen(false)}
      />

      <button
        type="button"
        className="mx-auto mt-8 flex items-center px-2.5 py-1.5 border border-transparent text-xs font-medium rounded text-indigo-700 bg-indigo-100 hover:bg-indigo-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
        onClick={() => setIsAboutModalOpen(true)}
      >
        About this game
      </button>
    </div>
  );
}

export default App;
