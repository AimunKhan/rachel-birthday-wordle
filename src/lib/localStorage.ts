const gameStateKey = "gameState";

type StoredGameState = {
  guesses: string[];
  level: number;
};

export const saveGameStateToLocalStorage = ({
  guesses,
  level,
}: StoredGameState) => {
  const gameState = {
    guesses,
    level,
  };
  localStorage.setItem(gameStateKey, JSON.stringify(gameState));
};

export const loadGameStateFromLocalStorage = () => {
  const state = localStorage.getItem(gameStateKey);

  return state ? (JSON.parse(state) as StoredGameState) : null;
};
